// Disposable source extracts from AgentField 1d83dbb9.
// PauseManager: sdk/go/agent/pause.go:61-149. Callback branch: 427-433.
// The HTTP transport and manager types below are minimal local stand-ins;
// only the matching and fallback algorithms are being tested.
package probe

import (
 "sync"
 "testing"
)

type ApprovalResult struct {
 Decision string
 ExecutionID string
 ApprovalRequestID string
}
type pendingPause struct { ch chan ApprovalResult; resolved bool }
type PauseManager struct {
 mu sync.Mutex
 pending map[string]*pendingPause
 execToRequest map[string]string
}
func NewPauseManager() *PauseManager {
 return &PauseManager{pending: make(map[string]*pendingPause), execToRequest: make(map[string]string)}
}
func (m *PauseManager) Register(approvalRequestID, executionID string) <-chan ApprovalResult {
 m.mu.Lock()
 defer m.mu.Unlock()
 if existing, ok := m.pending[approvalRequestID]; ok { return existing.ch }
 p := &pendingPause{ch: make(chan ApprovalResult, 1)}
 m.pending[approvalRequestID] = p
 if executionID != "" { m.execToRequest[executionID] = approvalRequestID }
 return p.ch
}
func (m *PauseManager) Resolve(approvalRequestID string, result ApprovalResult) bool {
 m.mu.Lock()
 defer m.mu.Unlock()
 return m.resolveLocked(approvalRequestID, result)
}
func (m *PauseManager) resolveLocked(approvalRequestID string, result ApprovalResult) bool {
 p, ok := m.pending[approvalRequestID]
 if !ok { return false }
 delete(m.pending, approvalRequestID)
 for eid, rid := range m.execToRequest {
  if rid == approvalRequestID { delete(m.execToRequest, eid); break }
 }
 if p.resolved { return false }
 p.resolved = true
 p.ch <- result
 close(p.ch)
 return true
}
func (m *PauseManager) ResolveByExecutionID(executionID string, result ApprovalResult) bool {
 m.mu.Lock()
 defer m.mu.Unlock()
 rid, ok := m.execToRequest[executionID]
 if !ok { return false }
 return m.resolveLocked(rid, result)
}
// Extract of the actual callback dispatch branch; body/result have identical IDs.
func deliver(m *PauseManager, body ApprovalResult) bool {
 result := body
 resolved := false
 if body.ApprovalRequestID != "" { resolved = m.Resolve(body.ApprovalRequestID, result) }
 if !resolved && body.ExecutionID != "" { resolved = m.ResolveByExecutionID(body.ExecutionID, result) }
 return resolved
}
func TestLatePreviousRound(t *testing.T) {
 m := NewPauseManager()
 old := m.Register("round1", "execution")
 first := ApprovalResult{"approved","execution","round1"}
 if !deliver(m,first) || (<-old).ApprovalRequestID != "round1" { t.Fatal("round 1 failed") }
 next := m.Register("round2", "execution")
 if !deliver(m,first) { t.Fatal("expected source fallback to resolve") }
 if r:= <-next; r.ApprovalRequestID != "round1" { t.Fatal(r) }
 t.Log("prior round callback resolves the current round through execution fallback")
}
func TestExplicitRequestExecutionMismatch(t *testing.T) {
 m := NewPauseManager()
 ch := m.Register("round2", "execution-B")
 if !deliver(m,ApprovalResult{"approved","execution-A","round2"}) { t.Fatal("expected request ID match") }
 if r:= <-ch; r.ExecutionID != "execution-A" { t.Fatal(r) }
 t.Log("explicit request ID match alone does not verify the execution ID")
}
func TestExactRoundAndDuplicateControl(t *testing.T) {
 m := NewPauseManager()
 ch := m.Register("round1", "execution")
 r := ApprovalResult{"approved","execution","round1"}
 if !deliver(m,r) || (<-ch)!=r || deliver(m,r) { t.Fatal("unexpected duplicate handling") }
 t.Log("correct round succeeds; duplicate without a successor is ignored")
}
func TestMissingRequestIdLegacyControl(t *testing.T) {
 m := NewPauseManager()
 ch := m.Register("round1", "execution")
 if !deliver(m,ApprovalResult{"approved","execution",""}) || (<-ch).Decision!="approved" { t.Fatal("legacy fallback failed") }
 t.Log("missing request ID legacy fallback resolves the sole current waiter")
}
