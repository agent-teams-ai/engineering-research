import type {InteractiveSessionApi, Handoff, Session} from "../.work/runtime/index.js";
import type {SandboxManifestApi} from "../.work/orchestrator/api.js";

type Equal<Left, Right> = [Left] extends [Right] ? [Right] extends [Left] ? true : false : false;

export const actualRuntimeApiKeys: Equal<keyof InteractiveSessionApi,
  "open" | "read" | "submit" | "reply" | "interrupt" | "close" | "restore"> = true;
export const actualProviderSpiKeys: Equal<keyof Session,
  "sessionRef" | "submit" | "observe" | "respondToInteraction" | "interrupt" | "checkReadiness" | "checkpoint" | "close"> = true;
export const actualManifestApiKeys: Equal<keyof SandboxManifestApi, "getManifest"> = true;
export const actualHandoffAcceptance: Equal<Handoff["providerAcceptance"], "unknown"> = true;
export const actualSubmitKeys: Equal<keyof Parameters<InteractiveSessionApi["submit"]>[1],
  "commandId" | "inputId" | "content"> = true;
export const actualDriverSubmitKeys: Equal<keyof Parameters<Session["submit"]>[0],
  "inputId" | "operationRef" | "content"> = true;
