// Intentional type-negative consumer: every use below must be rejected.
// Scoped negative syntax fixture; no suppression or unsafe assertion.
import type {InteractiveSessionApi, Session, Handoff} from "../.work/runtime/index.js";
import type {SandboxManifestApi} from "../.work/orchestrator/api.js";

declare const runtime: InteractiveSessionApi;
declare const driver: Session;
declare const manifest: SandboxManifestApi;
declare const handoff: Handoff;

runtime.applyContext;
driver.applyContext;
manifest.applyContext;
export const providerAccepted: {readonly providerAcceptance: "accepted"} = handoff;
