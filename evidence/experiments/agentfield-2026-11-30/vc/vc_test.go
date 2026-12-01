// Synthetic AgentField source-extract probe, upstream 1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea.
// VCDocument shape: control-plane/pkg/types/did_types.go:181-269.
// sign/verify preimage and Ed25519: vc_issuance.go:253-293; vc_validation.go:274-315.
// Scope: local signature boundary, NOT the deployed VerifyVC API, resolver,
// tag authorization, W3C implementation, or a live service. No real keys.
package probe

import (
 "crypto/ed25519"
 "encoding/base64"
 "encoding/json"
 "fmt"
 "testing"
)

type VCDocument struct {
 Context []string `json:"@context"`
 Type []string `json:"type"`
 ID string `json:"id"`
 Issuer string `json:"issuer"`
 IssuanceDate string `json:"issuanceDate"`
 ExpirationDate string `json:"expirationDate,omitempty"`
 NotBefore string `json:"notBefore,omitempty"`
 CredentialSubject VCCredentialSubject `json:"credentialSubject"`
 Proof VCProof `json:"proof"`
}
type VCCredentialSubject struct {
 ExecutionID string `json:"executionId"`
 WorkflowID string `json:"workflowId"`
 SessionID string `json:"sessionId"`
 Caller VCCaller `json:"caller"`
 Target VCTarget `json:"target"`
 Execution VCExecution `json:"execution"`
 Audit VCAudit `json:"audit"`
}
type VCCaller struct {
 DID string `json:"did"`
 Type string `json:"type"`
 AgentNodeDID string `json:"agentNodeDid"`
}
type VCTarget struct {
 DID string `json:"did"`
 AgentNodeDID string `json:"agentNodeDid"`
 FunctionName string `json:"functionName"`
}
type VCExecution struct {
 InputHash string `json:"inputHash"`
 OutputHash string `json:"outputHash"`
 Timestamp string `json:"timestamp"`
 DurationMS int `json:"durationMs"`
 Status string `json:"status"`
 ErrorMessage string `json:"errorMessage,omitempty"`
}
type VCAudit struct {
 InputDataHash string `json:"inputDataHash"`
 OutputDataHash string `json:"outputDataHash"`
 Metadata map[string]interface{} `json:"metadata"`
}
type VCProof struct {
 Type string `json:"type"`
 Created string `json:"created"`
 VerificationMethod string `json:"verificationMethod"`
 ProofPurpose string `json:"proofPurpose"`
 ProofValue string `json:"proofValue"`
}
// Local stand-ins for the already-resolved identity and service.
type DIDIdentity struct { PublicKeyJWK, PrivateKeyJWK string }
type VCService struct{}
func requireSigningKey(identity *DIDIdentity) error {
 if identity == nil { return fmt.Errorf("cannot sign: no DID identity") }
 if identity.PrivateKeyJWK == "" { return fmt.Errorf("cannot sign: no private key available") }
 return nil
}
// Upstream method bodies; only package qualifiers removed, error text in
// requireSigningKey simplified for the local identity stand-in.
func (s *VCService) signVC(vcDoc *VCDocument, callerIdentity *DIDIdentity) (string, error) {
 if err := requireSigningKey(callerIdentity); err != nil { return "", err }
 vcCopy := *vcDoc
 vcCopy.Proof = VCProof{}
 canonicalBytes, err := json.Marshal(vcCopy)
 if err != nil { return "", fmt.Errorf("failed to marshal VC for signing: %w", err) }
 var jwk map[string]interface{}
 if err := json.Unmarshal([]byte(callerIdentity.PrivateKeyJWK), &jwk); err != nil { return "", fmt.Errorf("failed to parse private key JWK: %w", err) }
 dValue, ok := jwk["d"].(string)
 if !ok { return "", fmt.Errorf("invalid private key JWK: missing 'd' parameter") }
 privateKeySeed, err := base64.RawURLEncoding.DecodeString(dValue)
 if err != nil { return "", fmt.Errorf("failed to decode private key seed: %w", err) }
 if len(privateKeySeed) != ed25519.SeedSize { return "", fmt.Errorf("invalid private key seed length: got %d, want %d", len(privateKeySeed), ed25519.SeedSize) }
 privateKey := ed25519.NewKeyFromSeed(privateKeySeed)
 signature := ed25519.Sign(privateKey, canonicalBytes)
 return base64.RawURLEncoding.EncodeToString(signature), nil
}
func (s *VCService) verifyVCSignature(vcDoc *VCDocument, issuerIdentity *DIDIdentity) (bool, error) {
 vcCopy := *vcDoc
 vcCopy.Proof = VCProof{}
 canonicalBytes, err := json.Marshal(vcCopy)
 if err != nil { return false, fmt.Errorf("failed to marshal VC for verification: %w", err) }
 var jwk map[string]interface{}
 if err := json.Unmarshal([]byte(issuerIdentity.PublicKeyJWK), &jwk); err != nil { return false, fmt.Errorf("failed to parse public key JWK: %w", err) }
 xValue, ok := jwk["x"].(string)
 if !ok { return false, fmt.Errorf("invalid public key JWK: missing 'x' parameter") }
 publicKeyBytes, err := base64.RawURLEncoding.DecodeString(xValue)
 if err != nil { return false, fmt.Errorf("failed to decode public key: %w", err) }
 if len(publicKeyBytes) != ed25519.PublicKeySize { return false, fmt.Errorf("invalid public key length: got %d, want %d", len(publicKeyBytes), ed25519.PublicKeySize) }
 publicKey := ed25519.PublicKey(publicKeyBytes)
 signatureBytes, err := base64.RawURLEncoding.DecodeString(vcDoc.Proof.ProofValue)
 if err != nil { return false, fmt.Errorf("failed to decode signature: %w", err) }
 return ed25519.Verify(publicKey, canonicalBytes, signatureBytes), nil
}
func syntheticIdentity(marker byte) *DIDIdentity {
 seed := make([]byte, ed25519.SeedSize)
 seed[0] = marker // public synthetic seed; never use for real signing
 public := ed25519.NewKeyFromSeed(seed).Public().(ed25519.PublicKey)
 return &DIDIdentity{PublicKeyJWK: fmt.Sprintf(`{"x":"%s"}`,base64.RawURLEncoding.EncodeToString(public)),PrivateKeyJWK:fmt.Sprintf(`{"d":"%s"}`,base64.RawURLEncoding.EncodeToString(seed))}
}
func fixture(t *testing.T) (VCDocument, *DIDIdentity) {
 t.Helper()
 identity := syntheticIdentity(1)
 doc := VCDocument{Context:[]string{"https://www.w3.org/2018/credentials/v1"},Type:[]string{"VerifiableCredential","AgentFieldExecutionCredential"},ID:"urn:synthetic:1",Issuer:"did:synthetic:issuer",IssuanceDate:"2026-01-01T00:00:00Z",CredentialSubject:VCCredentialSubject{ExecutionID:"synthetic-operation",Execution:VCExecution{Status:"succeeded"},Audit:VCAudit{Metadata:map[string]interface{}{"marker":"fixture"}}}}
 signature,err:= (&VCService{}).signVC(&doc,identity)
 if err!=nil {t.Fatal(err)}
 doc.Proof=VCProof{Type:"Ed25519Signature2020",Created:"2026-01-01T00:00:00Z",VerificationMethod:"did:synthetic:issuer#key-1",ProofPurpose:"assertionMethod",ProofValue:signature}
 return doc,identity
}
func assertSignature(t *testing.T,doc VCDocument,identity *DIDIdentity,want bool){
 t.Helper();got,err:=(&VCService{}).verifyVCSignature(&doc,identity);if err!=nil||got!=want {t.Fatalf("valid=%v err=%v want=%v",got,err,want)}
}
func TestOriginalSignature(t *testing.T){d,k:=fixture(t);assertSignature(t,d,k,true)}
func TestSignedSubjectMutationRejected(t *testing.T){d,k:=fixture(t);d.CredentialSubject.Execution.Status="failed";assertSignature(t,d,k,false)}
func TestWrongResolvedKeyRejected(t *testing.T){d,_:=fixture(t);assertSignature(t,d,syntheticIdentity(2),false)}
func TestProofCreatedNotInSignedPreimage(t *testing.T){d,k:=fixture(t);d.Proof.Created="2026-06-01T00:00:00Z";assertSignature(t,d,k,true);t.Log("signature alone does not authenticate proof.created")}
func TestProofMethodNotInSignedPreimage(t *testing.T){d,k:=fixture(t);d.Proof.VerificationMethod="did:synthetic:issuer#other-key";assertSignature(t,d,k,true);t.Log("signature alone uses the supplied resolved key, not the proof method")}
func TestProofTypeNotInSignedPreimage(t *testing.T){d,k:=fixture(t);d.Proof.Type="SyntheticUnknownProof";assertSignature(t,d,k,true);t.Log("signature alone does not authenticate proof.type")}
func TestUnknownRawClaimNotCoveredByTypedDecode(t *testing.T){d,k:=fixture(t);raw,err:=json.Marshal(d);if err!=nil{t.Fatal(err)};var envelope map[string]json.RawMessage;if err=json.Unmarshal(raw,&envelope);err!=nil{t.Fatal(err)};envelope["syntheticExtension"]=json.RawMessage(`"unsigned extension"`);raw,err=json.Marshal(envelope);if err!=nil{t.Fatal(err)};var decoded VCDocument;if err=json.Unmarshal(raw,&decoded);err!=nil{t.Fatal(err)};assertSignature(t,decoded,k,true);t.Log("unrecognized outer claim disappears before typed verification; not a verified claim")}
func TestDeclaredProofPurposeCheckedSeparately(t *testing.T){d,k:=fixture(t);d.Proof.ProofPurpose="authentication";assertSignature(t,d,k,true);if d.Proof.ProofPurpose=="assertionMethod"{t.Fatal("purpose guard should reject")};t.Log("signature primitive accepts changed purpose; actual VerifyVC applies separate assertionMethod guard")}
