import assert from "node:assert/strict";
import {createHash} from "node:crypto";

// A disposable single-Conversation fixture, not a proposed global history schema.
const occurrences = [
  {occurrenceRef: "TEST_occurrence_3", ordinal: 3, role: "user", text: "Continue"},
  {occurrenceRef: "TEST_occurrence_4", ordinal: 4, role: "user", text: "Continue"},
] as const;
const nextUserInput = {occurrenceRef: "TEST_occurrence_5", ordinal: 5, role: "user", text: "Continue"};
const expectedPayload = '{"participantRef":"TEST_member","workSnapshotRef":"work:11","instructionRef":"instructions:7","conversationRef":"TEST_conversation","throughOrdinal":4,"history":[{"occurrenceRef":"TEST_occurrence_3","ordinal":3,"role":"user","text":"Continue"},{"occurrenceRef":"TEST_occurrence_4","ordinal":4,"role":"user","text":"Continue"}]}';

function render(history: readonly (typeof occurrences)[number][]): string {
  return JSON.stringify({participantRef: "TEST_member", workSnapshotRef: "work:11",
    instructionRef: "instructions:7", conversationRef: "TEST_conversation", throughOrdinal: 4, history});
}

export function digest(payload: string): string {
  return createHash("sha256").update(payload, "utf8").digest("hex");
}

export function payloadCounterexample() {
  const rendered = render(occurrences);
  assert.equal(rendered, expectedPayload, "independent literal oracle fixes exact materialized payload");
  assert.equal(rendered.includes(nextUserInput.occurrenceRef), false);
  assert.equal(nextUserInput.text, occurrences[0].text);
  const deduplicated = occurrences.filter((item, index) => occurrences.findIndex((other) => other.text === item.text) === index);
  const wrongPayload = render(deduplicated);
  assert.notEqual(wrongPayload, expectedPayload, "same text cannot erase a distinct product occurrence");
  return {payload: rendered, digest: digest(expectedPayload), nextUserInput,
    evidence: {evidenceClass: "executed-proposed-payload-fixture",
      retainedOccurrenceRefs: occurrences.map((item) => item.occurrenceRef),
      nextUserInputRef: nextUserInput.occurrenceRef,
      nextUserInputAbsentFromTransferredPayload: true,
      wrongControl: {id: "deduplicate-history-by-text", killed: true},
      limit: "This payload fixture preserves attributed occurrences; it is not a provider-native transcript or authority grant."}};
}
