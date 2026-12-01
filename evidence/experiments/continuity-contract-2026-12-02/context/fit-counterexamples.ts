import assert from "node:assert/strict";
import {fitOracle, verifyCases} from "./oracle.js";

interface Contribution {readonly ref: string; readonly text: string; readonly requirement: "mandatory" | "optional"}
type Fit = {readonly kind: "mandatory-overflow"} |
  {readonly kind: "compiled" | "compiled-with-optional-omission"; readonly text: string; readonly refs: readonly string[]};
const required: readonly Contribution[] = [
  {ref: "identity:1", text: "Member B", requirement: "mandatory"},
  {ref: "work:11", text: "Review Work 11", requirement: "mandatory"},
  {ref: "instructions:7", text: "No effect without current authority", requirement: "mandatory"},
];
const optional: Contribution = {ref: "conversation:5", text: "Prior optional discussion", requirement: "optional"};
const bytes = (value: string): number => new TextEncoder().encode(value).byteLength;

/** Representation-byte fixture, not provider tokenization or context-window qualification. */
function fit(contributions: readonly Contribution[], budgetBytes: number): Fit {
  const selected = contributions.filter((item) => item.requirement === "mandatory");
  const render = (): string => selected.map((item) => item.text).join("\n");
  if (bytes(render()) > budgetBytes) {return {kind: "mandatory-overflow"};}
  let omitted = false;
  for (const item of contributions.filter((value) => value.requirement === "optional")) {
    if (bytes(`${render()}\n${item.text}`) <= budgetBytes) {selected.push(item);} else {omitted = true;}
  }
  return {kind: omitted ? "compiled-with-optional-omission" : "compiled", text: render(), refs: selected.map((item) => item.ref)};
}

function truncateMandatoryWrongControl(contributions: readonly Contribution[], budgetBytes: number): Fit {
  return {kind: "compiled", text: contributions.map((item) => item.text).join("\n").slice(0, budgetBytes),
    refs: contributions.map((item) => item.ref)};
}

export function runFitCases() {
  const mandatoryBytes = bytes(required.map((item) => item.text).join("\n"));
  const result = fit(required, mandatoryBytes);
  assert.notEqual(result.kind, "mandatory-overflow");
  if (result.kind !== "mandatory-overflow") {
    assert.deepEqual(result.refs, ["identity:1", "work:11", "instructions:7"]);
    assert.equal(result.text, "Member B\nReview Work 11\nNo effect without current authority");
  }
  const actual = {
    "mandatory-content-fits": result.kind,
    "optional-content-omitted": fit([...required, optional], mandatoryBytes).kind,
    "mandatory-content-overflow": fit(required, mandatoryBytes - 1).kind,
  };
  const adapterCalls: string[] = [];
  const overflow = fit(required, mandatoryBytes - 1);
  if (overflow.kind !== "mandatory-overflow") {adapterCalls.push(overflow.text);}
  assert.deepEqual(adapterCalls, [], "required overflow prevents calling a proposed apply adapter");
  const truncationControl = truncateMandatoryWrongControl(required, mandatoryBytes - 1);
  assert.notEqual(truncationControl.kind, fitOracle["mandatory-content-overflow"]);
  if (truncationControl.kind !== "mandatory-overflow") {
    assert.notEqual(truncationControl.text, "Member B\nReview Work 11\nNo effect without current authority");
  }
  return {cases: verifyCases(fitOracle, actual), mandatoryOverflowApplyCalls: adapterCalls.length,
    wrongControl: {id: "truncate-mandatory-and-report-compiled", killed: true, expected: "mandatory-overflow", observed: truncationControl.kind},
    limit: "The byte budget describes this disposable representation only; actual provider formatting/tokenization remains unqualified."};
}
