/** Independent literal expectations chosen from the pinned owner invariants. */
export const manifestOracle = {
  "valid-sandbox-manifest": "accepted",
  "foreign-tenant": "PERMISSION_DENIED",
  "foreign-workspace": "INVALID_ARGUMENT",
  "raw-workspace-path": "INVALID_ARGUMENT",
  "untrusted-application-claim": "INVALID_ARGUMENT",
  "noncanonical-exact-time": "INVALID_ARGUMENT",
  "large-exact-time": "accepted",
  "optional-work-snapshot-absent": "accepted",
  "changed-instruction-ref": "fingerprint-changed",
  "changed-work-snapshot-ref": "fingerprint-changed",
  "held-authority-read": "entry-snapshot-preserved",
  "repeated-read-current-authority": "PERMISSION_DENIED",
} as const;

export const applicationOracle = {
  "exact-context-receipt": "applied",
  "only-sdk-consumed": "not-applied",
  "lost-application-acknowledgement": "unknown",
  "old-manifest-fingerprint": "stale",
  "foreign-tenant-receipt": "stale",
  "wrong-session-receipt": "stale",
  "old-runtime-generation": "stale",
  "old-config-revision": "stale",
  "old-tool-contract-revision": "stale",
  "old-source-revision-at-same-ordinal": "stale",
  "old-grant-revision-at-same-ordinal": "stale",
  "other-application-command": "stale",
  "different-payload-digest": "stale",
  "assistant-output-during-no-turn": "anomaly",
  "tool-output-during-no-turn": "anomaly",
  "required-content-omitted": "required-content-missing",
} as const;

export const fitOracle = {
  "mandatory-content-fits": "compiled",
  "optional-content-omitted": "compiled-with-optional-omission",
  "mandatory-content-overflow": "mandatory-overflow",
} as const;

export interface CaseResult {
  readonly id: string;
  readonly expected: string;
  readonly actual: string;
}

export function verifyCases(
  expected: Readonly<Record<string, string>>,
  actual: Readonly<Record<string, string>>,
): readonly CaseResult[] {
  if (Object.keys(expected).length !== Object.keys(actual).length) {
    throw new Error("case census differs from the independent oracle");
  }
  return Object.entries(expected).map(([id, wanted]) => {
    const observed = actual[id];
    if (observed !== wanted) {
      throw new Error(`${id}: expected ${wanted}, observed ${observed}`);
    }
    return {id, expected: wanted, actual: observed};
  });
}
