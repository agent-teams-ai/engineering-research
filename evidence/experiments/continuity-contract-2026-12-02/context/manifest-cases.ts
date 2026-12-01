import assert from "node:assert/strict";
import {SandboxManifestError} from "./.work/orchestrator/application/api.js";
import type {ManifestRequestContext, SandboxManifest} from "./.work/orchestrator/application/api.js";
import {assertManifest} from "./.work/orchestrator/application/manifest-validation.js";
import {createManifestApi} from "./.work/orchestrator/application/create-manifest-api.js";
import {manifestFingerprint} from "./.work/orchestrator/domain/manifest.js";
import {manifestOracle, verifyCases} from "./oracle.js";

const scope: ManifestRequestContext = {
  tenantId: "TEST_tenant",
  projectId: "tenants/TEST_tenant/projects/TEST_project",
  principalId: "TEST_subject",
};
const manifest: SandboxManifest = {
  name: `${scope.projectId}/contextManifests/portable-b`,
  workspace: `${scope.projectId}/workspaces/disposable`,
  agentProfileVersion: `${scope.projectId}/agentProfileVersions/member-v1`,
  runPolicySnapshot: `${scope.projectId}/runPolicySnapshots/run-v1`,
  instructionRef: "instructions:revision-7",
  roleKey: "TEST_reviewer",
  workSnapshotRef: "work:revision-11",
  createdAt: "9007199254740993",
};

function validationOutcome(context: ManifestRequestContext, value: SandboxManifest): string {
  try {
    assertManifest(context, value);
    return "accepted";
  } catch (error: unknown) {
    if (error instanceof SandboxManifestError) {return error.code;}
    throw error;
  }
}

async function heldAuthorityRead(): Promise<string> {
  const context = {...scope};
  const input = {name: manifest.name};
  const gate = Promise.withResolvers<void>();
  let received: unknown;
  const api = createManifestApi({
    authorization: {async assertAuthorized() {await gate.promise;}},
    store: {async read(authority, name) {received = {authority, name}; return manifest;}},
  });
  const pending = api.getManifest(context, input);
  context.projectId = "tenants/TEST_tenant/projects/other";
  context.principalId = "TEST_changed_subject";
  input.name = `${scope.projectId}/contextManifests/other`;
  gate.resolve();
  const returned = await pending;
  assert.deepEqual(received, {authority: scope, name: manifest.name});
  assert.deepEqual(returned, manifest);
  return "entry-snapshot-preserved";
}

async function repeatedReadAuthority(): Promise<string> {
  let authorized = true;
  let reads = 0;
  const api = createManifestApi({
    authorization: {async assertAuthorized() {
      if (!authorized) {throw new SandboxManifestError("PERMISSION_DENIED", "TEST revoked");}
    }},
    store: {async read() {reads += 1; return manifest;}},
  });
  await api.getManifest(scope, {name: manifest.name});
  authorized = false;
  try {
    await api.getManifest(scope, {name: manifest.name});
    throw new Error("revoked authority unexpectedly read a manifest");
  } catch (error: unknown) {
    assert.equal(reads, 1);
    if (error instanceof SandboxManifestError) {return error.code;}
    throw error;
  }
}

export async function runManifestCases() {
  const {workSnapshotRef: _workSnapshotRef, ...withoutWork} = manifest;
  const fingerprint = manifestFingerprint(manifest);
  const actual: Record<keyof typeof manifestOracle, string> = {
    "valid-sandbox-manifest": validationOutcome(scope, manifest),
    "foreign-tenant": validationOutcome({...scope, tenantId: "other"}, manifest),
    "foreign-workspace": validationOutcome(scope, {...manifest, workspace: "tenants/other/projects/other/workspaces/disposable"}),
    "raw-workspace-path": validationOutcome(scope, {...manifest, workspace: "/tmp/TEST-workspace"}),
    "untrusted-application-claim": validationOutcome(scope, {...manifest, ...{contextApplied: true}}),
    "noncanonical-exact-time": validationOutcome(scope, {...manifest, createdAt: "-0"}),
    "large-exact-time": validationOutcome(scope, {...manifest, createdAt: "9007199254740993123456"}),
    "optional-work-snapshot-absent": validationOutcome(scope, withoutWork),
    "changed-instruction-ref": manifestFingerprint({...manifest, instructionRef: "instructions:revision-8"}) === fingerprint ? "same-fingerprint" : "fingerprint-changed",
    "changed-work-snapshot-ref": manifestFingerprint({...manifest, workSnapshotRef: "work:revision-12"}) === fingerprint ? "same-fingerprint" : "fingerprint-changed",
    "held-authority-read": await heldAuthorityRead(),
    "repeated-read-current-authority": await repeatedReadAuthority(),
  };
  return {
    evidenceClass: "executed-exact-source-local-owner-validation",
    cases: verifyCases(manifestOracle, actual),
    limitations: [
      "No PostgreSQL adapter or provider was invoked.",
      "The admitted SandboxManifest permits an absent Work snapshot; it does not certify portable carryover completeness.",
      "Scoped source-reference validation and authorized retrieval are not context application.",
    ],
  };
}
