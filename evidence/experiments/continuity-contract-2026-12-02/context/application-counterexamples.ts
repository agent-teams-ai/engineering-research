import assert from "node:assert/strict";
import type {Handoff, SessionRef} from "./.work/runtime/index.js";
import {applicationOracle, verifyCases} from "./oracle.js";
import {runFitCases} from "./fit-counterexamples.js";
import {digest, payloadCounterexample} from "./payload-counterexample.js";

/** Fixture-local candidate evidence model. No inspected runtime method implements it. */
interface Binding {
  readonly manifestFingerprint: string;
  readonly payloadDigest: string;
  readonly session: SessionRef;
  readonly configRevision: string;
  readonly toolContractRevision: string;
  readonly sourceRevision: string;
  readonly grantRevision: string;
  readonly commandId: string;
}
type AppliedEvidence = {readonly kind: "context-application"; readonly binding: Binding;
  readonly output: "none" | "assistant" | "tool"; readonly omittedRequiredRefs: readonly string[]};
type Evidence = AppliedEvidence |
  {readonly kind: "sdk-consumed"; readonly handoff: Handoff} |
  {readonly kind: "unknown"; readonly binding: Binding};
type Disposition = "applied" | "not-applied" | "unknown" | "stale" | "anomaly" | "required-content-missing";

const portable = payloadCounterexample();
const expectedBinding: Binding = {
  manifestFingerprint: "TEST-immutable-manifest-B-fingerprint",
  payloadDigest: portable.digest,
  session: {tenantId: "TEST_tenant", projectId: "TEST_project", sessionId: "TEST_session_B", generation: 2},
  configRevision: "TEST_config_7", toolContractRevision: "TEST_tool_contract_4",
  sourceRevision: "TEST_source_11", grantRevision: "TEST_grant_3", commandId: "TEST_apply_B_1",
};
const received: {payload: string; binding: Binding}[] = [];
// Deliberately synthetic recording receiver. It validates serialized bytes only.
function recordCandidateApplication(payload: string, binding: Binding): AppliedEvidence {
  received.push(structuredClone({payload, binding}));
  return {kind: "context-application", binding: {...binding, payloadDigest: digest(payload)},
    output: "none", omittedRequiredRefs: []};
}
const exactEvidence = recordCandidateApplication(portable.payload, expectedBinding);

function sameBinding(left: Binding, right: Binding): boolean {
  return left.manifestFingerprint === right.manifestFingerprint && left.payloadDigest === right.payloadDigest &&
    left.session.tenantId === right.session.tenantId && left.session.projectId === right.session.projectId &&
    left.session.sessionId === right.session.sessionId && left.session.generation === right.session.generation &&
    left.configRevision === right.configRevision && left.toolContractRevision === right.toolContractRevision &&
    left.sourceRevision === right.sourceRevision && left.grantRevision === right.grantRevision &&
    left.commandId === right.commandId;
}

/** Proposed adapter interpretation; this classifier cannot create application evidence. */
function disposition(evidence: Evidence): Disposition {
  if (evidence.kind === "sdk-consumed") {return "not-applied";}
  if (!sameBinding(evidence.binding, expectedBinding)) {return "stale";}
  if (evidence.kind === "unknown") {return "unknown";}
  if (evidence.output !== "none") {return "anomaly";}
  if (evidence.omittedRequiredRefs.length > 0) {return "required-content-missing";}
  return "applied";
}

function boundEvidence(changes: Partial<Binding>): AppliedEvidence {
  return {...exactEvidence, binding: {...expectedBinding, ...changes}};
}

const evidenceCases: Readonly<Record<keyof typeof applicationOracle, Evidence>> = {
  "exact-context-receipt": exactEvidence,
  "only-sdk-consumed": {kind: "sdk-consumed", handoff: {
    inputId: "TEST_context_as_input", operationRef: "TEST_turn_1",
    delivery: "client-consumed", providerAcceptance: "unknown",
  }},
  "lost-application-acknowledgement": {kind: "unknown", binding: expectedBinding},
  "old-manifest-fingerprint": boundEvidence({manifestFingerprint: "TEST-old-manifest-A-fingerprint"}),
  "foreign-tenant-receipt": boundEvidence({session: {...expectedBinding.session, tenantId: "TEST_foreign"}}),
  "wrong-session-receipt": boundEvidence({session: {...expectedBinding.session, sessionId: "TEST_session_A"}}),
  "old-runtime-generation": boundEvidence({session: {...expectedBinding.session, generation: 1}}),
  "old-config-revision": boundEvidence({configRevision: "TEST_config_6"}),
  "old-tool-contract-revision": boundEvidence({toolContractRevision: "TEST_tool_contract_3"}),
  "old-source-revision-at-same-ordinal": boundEvidence({sourceRevision: "TEST_source_10"}),
  "old-grant-revision-at-same-ordinal": boundEvidence({grantRevision: "TEST_grant_2"}),
  "other-application-command": boundEvidence({commandId: "TEST_apply_fresh_id_after_unknown"}),
  "different-payload-digest": boundEvidence({payloadDigest: digest("TEST_wrong_payload")}),
  "assistant-output-during-no-turn": {...exactEvidence, output: "assistant"},
  "tool-output-during-no-turn": {...exactEvidence, output: "tool"},
  "required-content-omitted": {...exactEvidence, omittedRequiredRefs: ["instructions:7"]},
};

function wrongControl(evidence: Evidence, mutation: "handoff" | "binding" | "output"): Disposition {
  if (mutation === "handoff" && evidence.kind === "sdk-consumed") {return "applied";}
  if (mutation === "binding" && evidence.kind === "context-application") {
    return disposition({...evidence, binding: expectedBinding});
  }
  if (mutation === "output" && evidence.kind === "context-application") {
    return disposition({...evidence, output: "none"});
  }
  return disposition(evidence);
}

export function runApplicationCounterexamples() {
  const expectedById: Readonly<Record<string, string>> = applicationOracle;
  const actual = Object.fromEntries(Object.entries(evidenceCases).map(([id, evidence]) => [id, disposition(evidence)]));
  const checked = verifyCases(applicationOracle, actual);
  const controls = (["handoff", "binding", "output"] as const).map((mutation) => {
    const mismatches = Object.entries(evidenceCases).filter(([id, evidence]) =>
      wrongControl(evidence, mutation) !== expectedById[id]).map(([id]) => id);
    assert.ok(mismatches.length > 0, `independent oracle failed to reject ${mutation} control`);
    return {mutation, killed: true, mismatches};
  });
  assert.deepEqual(received, [{payload: portable.payload, binding: expectedBinding}]);
  const unknown = evidenceCases["lost-application-acknowledgement"];
  assert.equal(unknown.kind, "unknown");
  if (unknown.kind === "unknown") {assert.deepEqual(unknown.binding, expectedBinding);}
  return {
    evidenceClass: "executed-proposed-adapter-counterexamples-not-production-qualification",
    cases: checked, wrongControls: controls, representationFit: runFitCases(), payload: portable.evidence,
    recordingReceiver: {applicationRequests: received.length, exactPayloadDigest: portable.digest,
      exactTargetAndPayloadMatched: true, unknownRetainedCommandId: expectedBinding.commandId},
    limitations: [
      "The context-application receiver and receipt are hypothetical. No inspected runtime API or provider SPI implements them.",
      "Exact receipt classification establishes neither current authorization nor product readiness or model understanding.",
      "No provider tokenizer, SDK, transport, durable application ledger, retry scheduler, restart or real application was executed.",
      "Source and grant revisions are fixture bindings; their authoritative adapters remain owner work.",
    ],
  };
}
