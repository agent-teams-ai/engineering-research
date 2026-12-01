package probe

import (
 "encoding/json"
 "sync"
 "sync/atomic"
 "testing"
 "time"
 "fmt"
)

// Exact body from execute_prepare.go L478-L491, upstream 1d83dbb9.
func canonicalReplayPayload(raw []byte) (string, bool) {
 if len(raw) == 0 { return "", false }
 var v interface{}
 if err := json.Unmarshal(raw, &v); err != nil { return "", false }
 encoded, err := json.Marshal(v)
 if err != nil { return "", false }
 return string(encoded), true
}

// selectVersionedAgent L138-L202 with only upstream AgentNode type and enum
// names replaced by minimal local stand-ins. Algorithm is unmodified.
type AgentNode struct { HealthStatus, LifecycleStatus string; TrafficWeight int; Version string }
const HealthStatusActive = "active"
const AgentStatusReady = "ready"
const AgentStatusOffline = "offline"
const AgentStatusPendingApproval = "pending_approval"
var versionRoundRobinCounter uint64
func selectVersionedAgent(versions []*AgentNode) (*AgentNode, string) {
 var healthy []*AgentNode
 for _, v := range versions {
  if v.HealthStatus == HealthStatusActive && v.LifecycleStatus == AgentStatusReady { healthy = append(healthy, v) }
 }
 if len(healthy) == 0 {
  for _, v := range versions {
   if v.LifecycleStatus != AgentStatusOffline && v.LifecycleStatus != AgentStatusPendingApproval { healthy = append(healthy, v) }
  }
 }
 if len(healthy) == 0 { return nil, "" }
 allEqual := true
 firstWeight := healthy[0].TrafficWeight
 totalWeight := 0
 for _, v := range healthy {
  w := v.TrafficWeight
  if w <= 0 { w = 100 }
  totalWeight += w
  if w != firstWeight { allEqual = false }
 }
 if allEqual || totalWeight == 0 {
  n := atomic.AddUint64(&versionRoundRobinCounter, 1) - 1
  idx := n % uint64(len(healthy))
  selected := healthy[idx]
  return selected, selected.Version
 }
 n := atomic.AddUint64(&versionRoundRobinCounter, 1) - 1
 counter := n % uint64(totalWeight)
 cumulative := 0
 for _, v := range healthy {
  w := v.TrafficWeight
  if w <= 0 { w = 100 }
  cumulative += w
  if uint64(cumulative) > counter { return v, v.Version }
 }
 return healthy[0], healthy[0].Version
}

// Exact signatureCache.seen algorithm from did_auth.go L91-L106.
type signatureCache struct { mu sync.Mutex; entries map[string]time.Time; ttl time.Duration; stop chan struct{} }
func (sc *signatureCache) seen(sig string) bool {
 sc.mu.Lock()
 defer sc.mu.Unlock()
 if expiry, exists := sc.entries[sig]; exists {
  if time.Now().Before(expiry) { return true }
  delete(sc.entries, sig)
 }
 sc.entries[sig] = time.Now().Add(sc.ttl)
 return false
}

// Exact Acquire algorithm from agent_concurrency.go (no logger/setup).
type AgentConcurrencyLimiter struct { maxPerAgent int; counts sync.Map }
func (l *AgentConcurrencyLimiter) Acquire(agentNodeID string) error {
 if l == nil || l.maxPerAgent <= 0 { return nil }
 actual, _ := l.counts.LoadOrStore(agentNodeID, new(int64))
 counter := actual.(*int64)
 current := atomic.AddInt64(counter, 1)
 if current > int64(l.maxPerAgent) {
  atomic.AddInt64(counter, -1)
  return fmt.Errorf("agent %s has reached max concurrent executions (%d)", agentNodeID, l.maxPerAgent)
 }
 return nil
}

func TestCanonicalIntegerCollision(t *testing.T) {
 a,ok:=canonicalReplayPayload([]byte(`{"input":{"n":9007199254740992}}`)); b,ok2:=canonicalReplayPayload([]byte(`{"input":{"n":9007199254740993}}`)); if !ok||!ok2||a!=b {t.Fatal(a,b)}; t.Logf("distinct integers collapse to %s",a)
}
func TestCanonicalOrdering(t *testing.T) {
 a,_:=canonicalReplayPayload([]byte(`{"b":2,"a":1}`)); b,_:=canonicalReplayPayload([]byte(`{"a":1,"b":2}`)); if a!=b {t.Fatal(a,b)}; t.Log("key order correctly canonicalized")
}
func TestCanonicalDuplicateKey(t *testing.T) {
 a,_:=canonicalReplayPayload([]byte(`{"a":1,"a":2}`)); b,_:=canonicalReplayPayload([]byte(`{"a":2}`)); if a!=b {t.Fatal(a,b)}; t.Logf("duplicate field is silently collapsed: %s",a)
}
func TestZeroWeight(t *testing.T) {
 atomic.StoreUint64(&versionRoundRobinCounter,0); v:=[]*AgentNode{{"active","ready",100,"stable"},{"active","ready",0,"candidate"}}; n:=map[string]int{}; for i:=0;i<200;i++ {_,x:=selectVersionedAgent(v); n[x]++}; if n["candidate"]!=100 {t.Fatal(n)}; t.Log(n)
}
func TestNoAffinity(t *testing.T) {
 atomic.StoreUint64(&versionRoundRobinCounter,0); v:=[]*AgentNode{{"active","ready",1,"v1"},{"active","ready",1,"v2"}}; _,a:=selectVersionedAgent(v); _,b:=selectVersionedAgent(v); if a==b {t.Fatal(a,b)}; t.Log(a,b,"selector has no Run identity input")
}
func TestUnhealthyFallback(t *testing.T) {
 v:=[]*AgentNode{{"inactive","ready",100,"not-active"}}; _,s:=selectVersionedAgent(v); if s!="not-active" {t.Fatal(s)}; t.Log("selector fallback chooses inactive ready row; later dispatch guard not exercised")
}
func TestIndependentReplayCaches(t *testing.T) {
 a:=&signatureCache{entries:map[string]time.Time{},ttl:time.Minute}; b:=&signatureCache{entries:map[string]time.Time{},ttl:time.Minute}; if a.seen("synthetic") || !a.seen("synthetic") || b.seen("synthetic") {t.Fatal("unexpected")}; t.Log("same-process duplicate rejected; independent instance accepts same cache key")
}
func TestIndependentAdmission(t *testing.T) {
 a:=&AgentConcurrencyLimiter{maxPerAgent:1}; b:=&AgentConcurrencyLimiter{maxPerAgent:1}; if a.Acquire("same")!=nil || a.Acquire("same")==nil || b.Acquire("same")!=nil {t.Fatal("unexpected")}; t.Log("one allowed per instance, two aggregate grants")
}
