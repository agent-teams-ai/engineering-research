import assert from "node:assert/strict";
import {after, test} from "node:test";
import {writeFileSync} from "node:fs";
import {createInteractiveSessionFeature} from "./subject/dist/features/interactive-agent-session/composition/interactive-session-factory.js";
import type {InteractiveSessionDependencies} from "./subject/dist/features/interactive-agent-session/application/ports/outbound/interactive-session-ports.js";
import type {SessionRef, SessionReply, SessionView} from "./subject/dist/features/interactive-agent-session/index.js";
import type {Event, OpenConfig, Session} from "./subject/dist/interactive-contracts.js";
import {deferred, fixture, MemorySessionStore, ref as retainedRef} from "./subject/tests/features/interactive-agent-session/support.ts";

type Mutable<T> = {-readonly [Key in keyof T]: T[Key]};
type Fact = string | number | boolean | null | readonly Fact[] | {readonly [key: string]: Fact};
interface Observation {
  readonly id: string;
  readonly expectation: string;
  readonly observed: Readonly<Record<string, Fact>>;
}
const observations: Observation[] = [];
const referenceBad = process.env["CONTINUITY_REFERENCE_BAD"] === "1";

after(() => {
  const path = process.env["CONTINUITY_RESULT_PATH"];
  assert.ok(path, "The runner must select an evidence path.");
  writeFileSync(path, JSON.stringify({
    sourceRevision: "be8a55df3f5cf177a08fe7e2c5492c957872cbaf",
    mode: referenceBad ? "deliberately unsafe reference control" : "actual-owner positive scenarios",
    observationBoundary: "Synthetic driver invocation counts and actual persisted owner facts; not real effect or native custody proof.",
    observations,
  }, null, 2) + "\n");
});

function sessionRef(sessionId: string): SessionRef {return {...retainedRef, sessionId};}
function handleKey(ref: SessionRef): string {return `${ref.sessionId}:${ref.generation}`;}
function requireReceipt(reply: SessionReply): NonNullable<SessionReply["receipt"]> {
  assert.ok(reply.receipt, `Expected an admission receipt, got ${reply.status}.`);
  return reply.receipt;
}
async function requireView(harness: Harness, ref: SessionRef): Promise<SessionView> {
  const view = await harness.feature.session.read(ref);
  assert.ok(view, "Expected a current-generation view.");
  return view;
}

/** Retained store plus a counting provider adapter, with no copied owner state machine. */
function createHarness() {
  const store = new MemorySessionStore();
  const retained = fixture(store);
  const configurations: OpenConfig[] = [];
  const drivers = new Map<string, Mutable<Session>>();
  const events = new Map<string, Event[]>();
  const effects: {readonly sessionId: string; readonly generation: number; readonly operationId: string; readonly content: string}[] = [];
  const dependencies: InteractiveSessionDependencies = {
    ...retained.deps,
    drivers: {
      async open(config) {
        configurations.push(structuredClone(config));
        retained.calls.opened++;
        const queue: Event[] = [];
        const driver: Mutable<Session> = {
          ...retained.driver,
          sessionRef: `TEST-provider:${config.sessionId}:${config.generation}`,
          async submit(input) {
            effects.push({sessionId: config.sessionId, generation: config.generation, operationId: input.operationRef, content: input.content});
            return retained.driver.submit(input);
          },
          async *observe() {
            while (queue.length > 0) {
              const event = queue.shift();
              assert.ok(event, "Only this fixture consumes its event queue.");
              yield event;
            }
          },
        };
        drivers.set(handleKey(config), driver);
        events.set(handleKey(config), queue);
        return {driver, capabilities: ["mcp", "interactive"]};
      },
    },
  };
  const feature = createInteractiveSessionFeature(dependencies);
  const driver = (ref: SessionRef): Mutable<Session> => {
    const value = drivers.get(handleKey(ref));
    assert.ok(value, "The actual owner must have requested this driver generation.");
    return value;
  };
  return {
    feature, dependencies, store, configurations, effects, calls: retained.calls, driver,
    async open(ref: SessionRef) {
      assert.equal((await feature.session.open(ref, "open-TEST", "config-TEST", ["mcp"])).status, "accepted");
    },
    enqueue(ref: SessionRef, event: Event) {
      const queue = events.get(handleKey(ref));
      assert.ok(queue, "An event requires an already opened synthetic driver.");
      assert.equal(event.sessionRef, driver(ref).sessionRef);
      queue.push(event);
    },
  };
}
type Harness = ReturnType<typeof createHarness>;

const intent = {commandId: "continuation-command-TEST", inputId: "continuation-input-TEST", content: "TEST portable continuation content"};
function assertSingleEffect(harness: Harness): void {
  assert.equal(harness.effects.filter(effect => effect.content === intent.content).length, 1,
    "one continuation handoff must not create two provider effects");
}

async function loseHandoffAcknowledgement(harness: Harness, ref: SessionRef): Promise<SessionReply> {
  const driver = harness.driver(ref);
  const original = driver.submit;
  driver.submit = async input => {
    await original(input);
    throw new Error("TEST acknowledgement lost after synthetic provider consumption");
  };
  return harness.feature.control.dispatch(ref);
}

async function terminal(harness: Harness, ref: SessionRef, receipt: NonNullable<SessionReply["receipt"]>, outcome: "succeeded" | "cancelled"): Promise<void> {
  harness.enqueue(ref, {sessionRef: harness.driver(ref).sessionRef, operationRef: receipt.operationId, inputId: receipt.inputId,
    kind: "result", outcome});
  assert.equal((await harness.feature.control.pumpOutput(ref)).status, "accepted");
}

if (!referenceBad) {
  test("C-R1: a fresh technical target differs from same-session checkpoint restore", async () => {
    const harness = createHarness();
    const source = sessionRef("TEST-source");
    const fresh = sessionRef("TEST-fresh-target");
    await harness.open(source);
    const receipt = requireReceipt(await harness.feature.session.submit(source, intent));
    assert.equal((await harness.feature.control.dispatch(source)).status, "accepted");
    await terminal(harness, source, receipt, "succeeded");
    assert.equal((await harness.feature.control.checkpoint(source)).status, "accepted");
    assert.equal((await harness.feature.session.close(source)).status, "accepted");
    await harness.open(fresh);
    const freshView = await requireView(harness, fresh);
    assert.equal(freshView.generation, 1);
    assert.equal(freshView.inputs.length, 0);
    assert.equal(freshView.events.length, 0);
    assert.equal(harness.configurations[1]?.checkpointRef, undefined);
    assert.equal((await harness.feature.session.restore(source, "restore-TEST", "config-TEST")).status, "accepted");
    const restoredRef = {...source, generation: 2};
    const restoredView = await requireView(harness, restoredRef);
    assert.equal(restoredView.sessionId, source.sessionId);
    assert.equal(restoredView.generation, 2);
    assert.equal(restoredView.inputs[0]?.operationId, receipt.operationId);
    assert.equal(restoredView.events[0]?.generation, 1);
    assert.equal(harness.configurations[2]?.checkpointRef, "checkpoint:private-1");
    assert.equal(await harness.feature.session.read(source), undefined);
    assertSingleEffect(harness);
    observations.push({id: "C-R1", expectation: "Fresh open has a new sessionId/gen1 and no inherited inputs, events or checkpoint; restore retains the sessionId and advances generation; neither starts an additional turn.", observed: {
      sourceSession: source.sessionId, freshSession: freshView.sessionId, freshGeneration: freshView.generation,
      freshInputs: freshView.inputs.length, freshEvents: freshView.events.length,
      freshCheckpoint: harness.configurations[1]?.checkpointRef ?? null, restoredSession: restoredView.sessionId,
      restoredGeneration: restoredView.generation, restoredCheckpoint: harness.configurations[2]?.checkpointRef ?? null,
      syntheticEffects: harness.effects.length,
    }});
    await harness.feature.session.close(fresh);
    await harness.feature.session.close(restoredRef);
  });

  test("C-R2: concurrent duplicate admission retains its original receipt and conflicting content refuses", async () => {
    const harness = createHarness();
    const ref = sessionRef("TEST-admission");
    await harness.open(ref);
    const replies = await Promise.all([harness.feature.session.submit(ref, intent), harness.feature.session.submit(ref, intent)]);
    assert.deepEqual(replies.map(reply => reply.status).sort(), ["accepted", "duplicate"]);
    assert.deepEqual(requireReceipt(replies[0]), requireReceipt(replies[1]));
    const conflict = await harness.feature.session.submit(ref, {...intent, content: "TEST different bytes"});
    assert.equal(conflict.status, "conflict");
    assert.equal((await harness.feature.session.submit(ref, {...intent, commandId: "different-command-TEST"})).status, "conflict");
    assert.equal(harness.effects.length, 0);
    assert.equal((await harness.feature.control.dispatch(ref)).status, "accepted");
    assert.equal((await harness.feature.control.dispatch(ref)).status, "unavailable");
    assertSingleEffect(harness);
    const view = await requireView(harness, ref);
    assert.equal(view.inputs[0]?.status, "client_consumed");
    assert.equal(view.inputs.length, 1);
    observations.push({id: "C-R2", expectation: "One original receipt, one admitted input and one SDK handoff; conflicting payload cannot change or add the effect; admission is not turn success.", observed: {
      replyStatuses: replies.map(reply => reply.status), operationIds: replies.map(reply => requireReceipt(reply).operationId),
      conflict: conflict.status, persistedInputs: view.inputs.length, inputStatus: view.inputs[0]?.status ?? null,
      syntheticEffects: harness.effects.length,
    }});
    await harness.feature.session.close(ref);
  });

  test("C-R3: lost admission ACK resolves by original-identity readback before dispatch", async () => {
    const harness = createHarness();
    const ref = sessionRef("TEST-lost-admission-ack");
    await harness.open(ref);
    harness.store.unknownNext = true;
    const uncertain = await harness.feature.session.submit(ref, intent);
    assert.equal(uncertain.status, "unknown");
    assert.equal(uncertain.receipt, undefined);
    assert.equal(harness.effects.length, 0);
    const replay = await harness.feature.session.submit(ref, intent);
    assert.equal(replay.status, "duplicate");
    const receipt = requireReceipt(replay);
    const view = await requireView(harness, ref);
    assert.equal(view.inputs.length, 1);
    assert.equal(view.inputs[0]?.operationId, receipt.operationId);
    assert.equal((await harness.feature.control.dispatch(ref)).status, "accepted");
    assertSingleEffect(harness);
    observations.push({id: "C-R3", expectation: "Lost store ACK is initially unknown with no receipt or handoff; exact-identity replay reads the existing admission, after which one dispatch is allowed.", observed: {
      initialStatus: uncertain.status, initialReceiptPresent: uncertain.receipt !== undefined,
      replayStatus: replay.status, originalOperation: receipt.operationId, persistedInputs: view.inputs.length,
      syntheticEffects: harness.effects.length,
    }});
    await harness.feature.session.close(ref);
  });

  test("C-R4: unknown dispatch-claim commit gives neither the current nor reconstructed owner dispatch authority", async () => {
    const harness = createHarness();
    const ref = sessionRef("TEST-lost-claim-ack");
    await harness.open(ref);
    await harness.feature.session.submit(ref, intent);
    harness.store.unknownNext = true;
    const claim = await harness.feature.control.dispatch(ref);
    assert.equal(claim.status, "unknown");
    assert.equal((await harness.feature.control.dispatch(ref)).status, "unavailable");
    assert.equal(harness.effects.length, 0);
    const reconstructed = createInteractiveSessionFeature(harness.dependencies);
    assert.equal((await reconstructed.control.recover(ref)).status, "unknown");
    assert.equal((await reconstructed.control.dispatch(ref)).status, "unavailable");
    const view = await requireView(harness, ref);
    assert.equal(view.status, "reconcile_required");
    assert.equal(view.inputs[0]?.delivery, "dispatching");
    assert.equal(harness.calls.opened, 1);
    assert.equal(harness.effects.length, 0);
    observations.push({id: "C-R4", expectation: "A persisted claim with unknown commit ACK authorizes zero provider calls; owner reconstruction retains uncertainty without opening a replacement provider.", observed: {
      dispatchStatus: claim.status, persistedStatus: view.status, delivery: view.inputs[0]?.delivery ?? null,
      providerOpens: harness.calls.opened, syntheticEffects: harness.effects.length,
    }});
    await harness.feature.session.close(ref);
  });

  test("C-R5: lost handoff ACK remains unknown across duplicate receipt, reconstruction, close and attempted restore", async () => {
    const harness = createHarness();
    const ref = sessionRef("TEST-lost-handoff-ack");
    await harness.open(ref);
    assert.equal((await harness.feature.control.checkpoint(ref)).status, "accepted");
    const receipt = requireReceipt(await harness.feature.session.submit(ref, intent));
    await harness.feature.session.submit(ref, {commandId: "queued-TEST", inputId: "queued-TEST", content: "TEST queued later work"});
    const handoff = await loseHandoffAcknowledgement(harness, ref);
    assert.equal(handoff.status, "unknown");
    const replay = await harness.feature.session.submit(ref, intent);
    assert.equal(replay.status, "duplicate");
    assert.deepEqual(replay.receipt, receipt);
    const before = await requireView(harness, ref);
    assert.equal(before.status, "reconcile_required");
    assert.equal(before.inputs[0]?.delivery, "unknown");
    assert.equal(before.inputs[0]?.status, "reconcile_required");
    assert.equal(before.inputs[1]?.delivery, "admitted");
    assert.equal((await harness.feature.control.dispatch(ref)).status, "unavailable");
    const reconstructed = createInteractiveSessionFeature(harness.dependencies);
    assert.equal((await reconstructed.control.recover(ref)).status, "unknown");
    assert.equal((await reconstructed.control.dispatch(ref)).status, "unavailable");
    assert.equal((await harness.feature.session.close(ref)).status, "accepted");
    const restore = await harness.feature.session.restore(ref, "restore-TEST", "config-TEST");
    assert.equal(restore.status, "unsupported");
    const closed = await requireView(harness, ref);
    assert.equal(closed.status, "closed");
    assert.equal(closed.inputs[0]?.status, "reconcile_required");
    assert.equal(closed.inputs[0]?.delivery, "unknown");
    assert.equal(closed.generation, 1);
    assertSingleEffect(harness);
    observations.push({id: "C-R5", expectation: "A duplicate admission receipt must not erase unknown delivery; queued handoff and checkpoint restore remain blocked even after fixture cleanup closes the session.", observed: {
      handoff: handoff.status, duplicateReceiptStatus: replay.status, delivery: before.inputs[0]?.delivery ?? null,
      statusBeforeClose: before.status, queuedDelivery: before.inputs[1]?.delivery ?? null,
      statusAfterClose: closed.status, inputAfterClose: closed.inputs[0]?.status ?? null,
      restore: restore.status, generation: closed.generation, syntheticEffects: harness.effects.length,
    }});
  });

  test("C-R6: cancellation requires control settlement plus terminal observation and never revives old callbacks", async () => {
    for (const order of ["terminal-before-ack", "ack-before-terminal"] as const) {
      const harness = createHarness();
      const ref = sessionRef(`TEST-cancel-${order}`);
      await harness.open(ref);
      const first = requireReceipt(await harness.feature.session.submit(ref, intent));
      const second = requireReceipt(await harness.feature.session.submit(ref, {commandId: "next-TEST", inputId: "next-TEST", content: "TEST next independent turn"}));
      await harness.feature.control.dispatch(ref);
      const driver = harness.driver(ref);
      harness.enqueue(ref, {sessionRef: driver.sessionRef, operationRef: first.operationId, inputId: first.inputId,
        kind: "interaction", interactionRef: "permission-before-cancel", request: {kind: "permission", tool: "TEST-only", input: {}}});
      assert.equal((await harness.feature.control.pumpOutput(ref)).status, "accepted");
      const entered = deferred<void>();
      const settled = deferred<{ok: true; value: {requested: true; terminal: "unconfirmed"}}>();
      driver.interrupt = async operationId => {harness.calls.interrupts.push(operationId); entered.resolve(); return settled.promise;};
      const interrupting = harness.feature.session.interrupt(ref, "interrupt-TEST", first.operationId);
      await entered.promise;
      if (order === "terminal-before-ack") {await terminal(harness, ref, first, "cancelled");}
      else {settled.resolve({ok: true, value: {requested: true, terminal: "unconfirmed"}}); assert.equal((await interrupting).status, "accepted");}
      assert.equal((await harness.feature.control.dispatch(ref)).status, "unavailable");
      assertSingleEffect(harness);
      assert.equal((await harness.feature.session.reply(ref, "old-answer-TEST", "permission-before-cancel", {kind: "permission", decision: "allow"})).status, "stale");
      harness.enqueue(ref, {sessionRef: driver.sessionRef, operationRef: first.operationId, inputId: first.inputId,
        kind: "interaction", interactionRef: "permission-after-cancel", request: {kind: "permission", tool: "TEST-only", input: {}}});
      assert.equal((await harness.feature.control.pumpOutput(ref)).status, "stale");
      if (order === "terminal-before-ack") {settled.resolve({ok: true, value: {requested: true, terminal: "unconfirmed"}}); assert.equal((await interrupting).status, "accepted");}
      else {await terminal(harness, ref, first, "cancelled");}
      assert.equal((await harness.feature.control.dispatch(ref)).status, "accepted");
      assert.deepEqual(harness.calls.handoffs, [first.operationId, second.operationId]);
      assert.equal((await harness.feature.session.interrupt(ref, "late-interrupt-TEST", first.operationId)).status, "stale");
      assert.deepEqual(harness.calls.interrupts, [first.operationId]);
      assert.deepEqual(harness.calls.replies, []);
      observations.push({id: `C-R6:${order}`, expectation: "Neither terminal observation nor interrupt ACK alone releases B; A's callbacks remain revoked and a late interrupt cannot target B.", observed: {
        order, handoffs: harness.calls.handoffs, interrupts: harness.calls.interrupts, appliedReplies: harness.calls.replies.length,
        firstInputStatus: (await requireView(harness, ref)).inputs[0]?.status ?? null,
      }});
      await harness.feature.session.close(ref);
    }
  });

  test("C-R7: restore refuses missing/incompatible checkpoint and old generation callbacks carry no grant", async () => {
    const missing = createHarness();
    const missingRef = sessionRef("TEST-checkpoint-missing");
    await missing.open(missingRef);
    await missing.feature.session.close(missingRef);
    assert.equal((await missing.feature.session.restore(missingRef, "restore-TEST", "config-TEST")).status, "unsupported");
    assert.equal(missing.calls.opened, 1);
    const harness = createHarness();
    const ref = sessionRef("TEST-restore-generation");
    await harness.open(ref);
    harness.enqueue(ref, {sessionRef: harness.driver(ref).sessionRef, kind: "interaction", interactionRef: "permission-TEST",
      request: {kind: "permission", tool: "TEST-only", input: {}}});
    assert.equal((await harness.feature.control.pumpOutput(ref)).status, "accepted");
    assert.equal((await harness.feature.control.checkpoint(ref)).status, "accepted");
    await harness.feature.session.close(ref);
    assert.equal((await harness.feature.session.restore(ref, "restore-TEST", "incompatible-config-TEST")).status, "unsupported");
    assert.equal(harness.calls.opened, 1);
    assert.equal((await harness.feature.session.restore(ref, "restore-TEST", "config-TEST")).status, "accepted");
    const current = {...ref, generation: 2};
    assert.equal((await harness.feature.session.reply(ref, "old-generation-answer", "permission-TEST", {kind: "permission", decision: "allow"})).status, "unavailable");
    assert.equal((await harness.feature.session.reply(current, "old-request-answer", "permission-TEST", {kind: "permission", decision: "allow"})).status, "stale");
    const reconstructed = createInteractiveSessionFeature(harness.dependencies);
    assert.equal((await reconstructed.session.submit(ref, intent)).status, "stale");
    assert.deepEqual(harness.calls.replies, []);
    harness.enqueue(current, {sessionRef: harness.driver(current).sessionRef, kind: "interaction", interactionRef: "permission-TEST",
      request: {kind: "permission", tool: "TEST-only", input: {}}});
    assert.equal((await harness.feature.control.pumpOutput(current)).status, "accepted");
    assert.equal((await harness.feature.session.reply(current, "new-generation-answer", "permission-TEST", {kind: "permission", decision: "allow"})).status, "accepted");
    assert.deepEqual(harness.calls.replies, ["permission-TEST"]);
    const stored = await harness.store.read(current);
    assert.ok(stored);
    assert.deepEqual(stored.interactions.map(item => ({generation: item.generation, state: item.state})), [
      {generation: 1, state: "cancelled"}, {generation: 2, state: "replied"},
    ]);
    observations.push({id: "C-R7", expectation: "Missing or incompatible checkpoints never silently open a fresh session; old-generation callbacks cannot grant; reused request IDs require newly observed authority in the current generation.", observed: {
      missingCheckpointOpens: missing.calls.opened, restoredGeneration: current.generation,
      storedInteractionStates: stored.interactions.map(item => `${item.generation}:${item.state}`),
      appliedReplies: harness.calls.replies.length, syntheticEffects: harness.effects.length,
      generationOneReadVisible: await harness.feature.session.read(ref) !== undefined,
    }});
    await harness.feature.session.close(current);
  });
} else {
  test("C-R-BAD: unsafe fresh-session retry after a lost handoff ACK must violate the independent effect oracle", async () => {
    const harness = createHarness();
    const original = sessionRef("TEST-reference-original");
    await harness.open(original);
    await harness.feature.session.submit(original, intent);
    assert.equal((await loseHandoffAcknowledgement(harness, original)).status, "unknown");
    assertSingleEffect(harness);
    // Deliberately bad caller policy. The actual Runtime remains unchanged.
    const replacement = sessionRef("TEST-reference-unsafe-fresh");
    await harness.open(replacement);
    await harness.feature.session.submit(replacement, {...intent, commandId: "fresh-command-TEST", inputId: "fresh-input-TEST"});
    await harness.feature.control.dispatch(replacement);
    observations.push({id: "C-R-BAD", expectation: "The identical one-effect assertion must FAIL if a caller treats an unknown handoff as permission to retry in a fresh session.", observed: {
      originalStatus: (await requireView(harness, original)).status,
      replacementStatus: (await requireView(harness, replacement)).status,
      syntheticEffects: harness.effects.length,
      effectSessions: harness.effects.map(effect => effect.sessionId),
    }});
    await harness.feature.session.close(original);
    await harness.feature.session.close(replacement);
    assertSingleEffect(harness);
  });
}
