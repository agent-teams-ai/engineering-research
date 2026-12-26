---
id: research.studies.runtime-industry
type: study
status: active
owner: research/maintainers
summary: Preserved Runtime industry evidence and maintained Agent Continuity research on harness switching, independently evolving contracts, authority and state.
---

# Agent Runtime Industry Architecture Research

## Import provenance and applicability

Imported into the central draft on 2026-11-04 from [the exact Runtime source](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-industry-architecture-research.md). Original stable ID: `evidence.agent-runtime.industry-architecture-research`. Original SHA-256: `3cb0a56f47137d6bffc555ff1ab046746ced69ab4ccd60c8b0d56f3687bdb266`. The [unchanged original bytes](../../evidence/imports/agent-runtime/agent-runtime-industry-architecture-research.md) and [manifest](../../data/import-provenance.json) retain the former metadata and source identity.

**The original dates, upstream versions, defect status and review limitations below are unchanged. This is not a November upstream re-audit.** Sections referring to Runtime choices, delivery slices, proposed tests or acceptance are historical owner-specific applicability, not central policy. Their current decisions remain in Runtime. The maintained central document has a new catalog ID; K/MR/GP lesson identities and original heading anchors remain intact. Product source bodies are retained for historical continuity; their maintained notices route readers to the central draft. Publication and reciprocal-route evidence are recorded in the [migration ledger](../methodology/research-migration.md).

## Observed target

Дата источников и проверки статусов: **26 октября 2026 года**. Приложение к исследованию архитектурного фундамента `agent-teams-ai/agent-runtime`; связан с [целевым планом](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-greenfield-foundation-plan.md) и [решениями/review](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-foundation-decisions-and-review.md). Исследованный runtime baseline — `518f1449acf6dda793662783ec9d918d4007c563`; это не аудит уже реализованного нового runtime. Сравниваются **52 разных проекта, протокола и инфраструктурных компонента**, сгруппированных по назначению. Подпроекты одного продукта не раздувают счётчик: Ray Core/Serve, Cloudflare Agents/Durable Objects и Dagger/container-use учтены каждый одной строкой.

Дополнение от **27.10.2026** хранится отдельно: [frameworks](agent-runtime-framework-research.md), [libraries](agent-runtime-library-research.md), [durability](agent-runtime-durability-research.md), [общий реестр уроков](agent-runtime-antipattern-register.md) и [синтез](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-modular-research.md). В частности, новый source snapshot учитывает уже существующий whole-harness API AI SDK и текущий статус AutoGen. Каталог ниже остаётся исследованием на указанную выше дату; его ширина не означает глубину полного аудита всех 52 проектов.

## Method

### Как читать доказательства

Исследование включает первоначальные независимые направления и их критическую перепроверку, затем шесть дополнительных направлений greenfield-плана: reusable libraries, whole-harness/session contracts, fleet, trust/isolation, отраслевой каталог и совместимость/доставка. Источники — официальные спецификации, документация, код, авторская архитектурная ретроспектива и реальные issue/PR с проверкой текущего статуса. Чужие продукты здесь не устанавливались и не проходили общий benchmark. Ключевые случаи повторно сверены по позднейшему состоянию PR/commit, а не раннему title или комментарию. Ширина обзора и глубина проверки явно различаются; 52 строки не означают 52 полных source-code audit.

**Глубина:** **У** — углублённый конкретный кейс в §2: причина, текущий статус, переносимый инвариант и предел вывода; **Ц** — целевое чтение официальной документации/спецификации или ограниченного исходника, только по указанной границе. У не означает аудит всего продукта. **Тип:** **H** — историческая исправленная проблема/архитектурная ретроспектива; **D** — документированная семантика/предел; **I** — наш инженерный вывод, не обнаруженный чужой дефект. Табличный «урок» включает I, если формулирует следствие для нашего проектирования.

Текущие `main`, `latest` и rolling docs — сведения на дату чтения. Их нельзя считать immutable production pins, обещанием будущей совместимости или квалификацией наших deployments. Merged в main отдельно от наличия исправления в каждом выпуске и установленном deployment. Чужой historical fix обосновывает тест нашего инварианта, но не доказывает наличие такого же дефекта у нас. Документированные ограничения Agno, Ray, OpenClaw, Jupyter, Wasmtime и других не переименовываются в неисправленные баги.

## Results

## 1. Каталог: одна защищаемая мысль на систему

### A. Полный harness, agent SDK и service composition — 15

| № | Проект | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 01 | OpenAI Codex app-server | Ц / D | Ответ `turn/start` и `turn/completed` — разные факты. Provider lifecycle остаётся в своём adapter/reducer; успешный RPC не завершает operation. | [App-server](https://developers.openai.com/codex/app-server) |
| 02 | Claude Agent SDK | Ц / D | SDK использует Claude Code loop; streaming-input и одноразовый query имеют разные lifetimes. Подмена model endpoint не заменяет этот harness. | [Overview](https://code.claude.com/docs/en/agent-sdk/overview), [input modes](https://code.claude.com/docs/en/agent-sdk/streaming-vs-single-mode) |
| 03 | OpenCode | Ц / D | HTTP commands, session status и SSE — разные поверхности. Boolean abort не является нашим receipt физической остановки и полного output drain. | [Server API](https://opencode.ai/docs/server/) |
| 04 | goose | Ц / D | ACP provider guide явно ограничивает resume/fork и различает goose/ACP session IDs. Общий протокол не даёт полной переносимости возможностей. | [ACP providers](https://goose-docs.ai/docs/guides/acp-providers/) |
| 05 | OpenHands | У / H | V0 coupling и mutable configuration переработаны в V1. Core/harness/environment/serving полезно разделять без копирования точного числа пакетов. | [Авторская ретроспектива, §§3–4](https://arxiv.org/html/2511.03690v2) |
| 06 | Microsoft Agent Framework | Ц / D | `BaseAgent`, chat-client agent, session storage и workflow state — отдельные конструкции. Сериализация local history и remote conversation locator не дают одинаковую custody. | [Agent source](https://github.com/microsoft/agent-framework/blob/main/python/packages/core/agent_framework/_agents.py), [storage](https://learn.microsoft.com/en-us/agent-framework/concepts/agents/conversations/storage) |
| 07 | Google ADK | Ц / D | Runner связывает agent с session/artifact/memory services. Agent Event и session persistence не должны стать универсальным DTO нашего engine. | [Runner source](https://github.com/google/adk-python/blob/main/src/google/adk/runners.py) |
| 08 | PydanticAI | Ц / D | Settled-step history и durable execution различны; документирован один durable backend на agent. Нельзя позволять двум wrappers независимо повторять один ambiguous effect. | [Durable execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/) |
| 09 | OpenAI Agents SDK | Ц / D | `ModelProvider` возвращает model; Runner сохраняет свой tools/handoff loop. Whole-harness replacement требует другого seam, чем смена LLM provider. | [ModelProvider](https://openai.github.io/openai-agents-js/openai/agents/interfaces/modelprovider/), [running agents](https://openai.github.io/openai-agents-js/guides/running-agents/) |
| 10 | Hugging Face smolagents | Ц / D | Sandbox одного code snippet и sandbox всей agent system — разные профили. Executor isolation не изолирует автоматически controller/model/tools. | [Secure code execution](https://huggingface.co/docs/smolagents/en/tutorials/secure_code_execution) |
| 11 | CrewAI | Ц / D | Crew/Flow — бизнесовая координация; `kickoff_async` оборачивает sync в thread, `akickoff` имеет иной путь. Async название не доказывает fleet capacity. | [Async execution](https://docs.crewai.com/v1.15.30/en/learn/kickoff-async) |
| 12 | Agno / AgentOS | У / D | Queue retry повторяет весь run и tool calls; default `max_attempts=1`. Store-scoped attempt fencing отдельно от идемпотентности внешних эффектов; non-Postgres session/run rows имеют явное исключение. | [Durable queue](https://docs.agno.com/agent-os/background-execution/durable-queue) |
| 13 | Letta | Ц / D | Persistent agent identity, harness и computer разделены; approval — continuation boundary, connection-owned callbacks не воскресают из сохранённых IDs. | [Terminology](https://docs.letta.com/reference/terminology), [App Server lifecycle](https://docs.letta.com/self-hosting/app-server/protocol-lifecycle) |
| 14 | Vercel AI SDK / Workflow integration | У / H, D | Durable `WorkflowAgent` ранее не переносил signed-approval поддержку core. Отдельно Workflow stream требует part state при mid-part resume. Wrapper сохраняет provenance и reader semantics. | [Issue19964](https://github.com/vercel/ai/issues/19964), [PR19976](https://github.com/vercel/ai/pull/19976); отдельно [Workflow resumable streams](https://workflow-sdk.dev/docs/ai/resumable-streams#mid-part-resumes) |
| 15 | OpenClaw | У / D | Один gateway — один оператор/взаимно доверяющая команда; `sessionKey` — routing selector. Hostile tenant isolation требует иной границы. | [Trust model](https://docs.openclaw.ai/gateway/security/trust-model) |

### B. Протоколы и semantics удалённого взаимодействия — 5

| № | Протокол | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 16 | ACP — Agent Client Protocol | Ц / D | Stable v1 prompt completion и draft v2 insertion ACK имеют разную семантику. Package version, protocol revision и required capabilities различаются. | [v1 initialization](https://agentclientprotocol.com/protocol/v1/initialization), [v2 migration](https://agentclientprotocol.com/protocol/v2/migration) |
| 17 | A2A | У / H + D | Task, message, context и subscription имеют разные lifetimes; исторический Python live-registry owner bypass исправлен. Locator не заменяет caller authority. | [Specification](https://a2a-protocol.org/latest/specification/), [PR1172](https://github.com/a2aproject/a2a-python/pull/1172) |
| 18 | Jupyter messaging | У / D | Shell reply, IOPub, control и heartbeat различны; async output допустим после idle. Foreground завершение не доказывает полный drain. | [Authoritative protocol](https://jupyter-client.readthedocs.io/en/stable/messaging.html) |
| 19 | Language Server Protocol | Ц / D | V3 capabilities эволюционируют отдельно от implementation version; нет общего numeric protocol handshake. Optional extensions и mandatory baseline нужно различать. | [3.18 initialize source](https://github.com/microsoft/language-server-protocol/blob/gh-pages/_specifications/lsp/3.18/general/initialize.md) |
| 20 | gRPC | Ц / D | Configured retry может replay request history; transport commitment после response headers — не application effect transaction. Проверяется реальная method/channel retry policy. | [Retry guide](https://grpc.io/docs/guides/retry/), [cancellation](https://grpc.io/docs/guides/cancellation/) |

### C. Actors, identity и локальная/распределённая ёмкость — 6

| № | Проект | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 21 | Ray Core / Serve | Ц / D | Logical resources используются для scheduling admission и не enforce physical CPU use/isolation. Concurrency budget отдельно от OS limits и cost/token budgets. | [Resources](https://docs.ray.io/en/latest/ray-core/scheduling/resources.html) |
| 22 | Microsoft AutoGen Core | Ц / D | Agent type/key и worker instance различны; distributed runtime — host/worker/RPC layer. Наличие agent ID не доказывает activation, persistence или recovery. | [Identity/lifecycle](https://microsoft.github.io/autogen/stable/user-guide/core-user-guide/core-concepts/agent-identity-and-lifecycle.html), [distributed runtime](https://microsoft.github.io/autogen/stable/user-guide/core-user-guide/framework/distributed-agent-runtime.html) |
| 23 | Microsoft Orleans | Ц / D | Grain identity переживает activation; collection и cluster membership имеют собственные механизмы. Heartbeat/liveness не заменяет exclusive execution authority. | [Activation collection](https://learn.microsoft.com/en-us/dotnet/orleans/host/configuration-guide/activation-collection), [cluster management](https://learn.microsoft.com/en-us/dotnet/orleans/implementation/cluster-management) |
| 24 | Dapr actors | У / H | Shared timer callback blocking исправлен per-actor loops; финальная concurrency unbounded. Per-actor serialization отдельно от aggregate admission. | [PR10145](https://github.com/dapr/dapr/pull/10145), [final redesign commit](https://github.com/dapr/dapr/commit/d774f9a785faf647615db3736a4845f1f019a46b) |
| 25 | Restate | Ц / D | Scoped concurrency/sharding key, durable step replay и deployment compatibility — отдельные contracts. Не выдавать concurrency limit за конечный backlog или external-effect transaction. | [Flow control](https://docs.restate.dev/services/flow-control), [durable steps](https://docs.restate.dev/develop/ts/durable-steps) |
| 26 | Cloudflare Agents / Durable Objects | Ц / D | Durable object identity и WebSocket могут переживать hibernation, in-memory instance — нет. Считать dormant identity и resident execution отдельно. | [DO lifecycle](https://developers.cloudflare.com/durable-objects/concepts/durable-object-lifecycle/), [Agents lifecycle](https://developers.cloudflare.com/agents/runtime/lifecycle/agent-class/) |

### D. Durable workflow, replay и retention — 5

| № | Проект | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 27 | Temporal | У / D | Reuse policy для closed workflow ID проверяется лишь по retained executions. Product command deduplication должен иметь собственный явно заданный horizon. | [Workflow/Run IDs](https://docs.temporal.io/workflow-execution/workflowid-runid) |
| 28 | LangGraph | Ц / D | Resume переиспользует persisted completed-task results; начатый незавершённый task может выполняться снова. Размещение эффекта в task не делает его exactly-once. | [Functional API idempotency](https://docs.langchain.com/oss/python/langgraph/functional-api#idempotency), [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) |
| 29 | DBOS | Ц / D | Внешний эффект step и checkpoint разделены crash window; DB transaction атомарен только в своей DB boundary. Нужны idempotency/query/reconciliation внешнего владельца. | [Step tutorial](https://docs.dbos.dev/golang/tutorials/step-tutorial), [transaction tutorial](https://docs.dbos.dev/golang/tutorials/transaction-tutorial) |
| 30 | Inngest | Ц / D | Invocation idempotency, stable step identity и external-service idempotency — разные границы. Изменение step IDs требует versioning, а не надежды на replay. | [Idempotency](https://www.inngest.com/docs/durable-execution/guides-and-advanced/idempotency), [versioning](https://www.inngest.com/docs/durable-execution/guides-and-advanced/versioning) |
| 31 | Mastra | У / H | Concurrent resume исправлен durable CAS до downstream execution, но есть store/config exceptions. Гарантия должна следовать фактической capability, а не имени SDK. | [PR21725](https://github.com/mastra-ai/mastra/pull/21725) |

### E. Execution environment, sandbox и native boundary — 11

| № | Проект | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 32 | Kubernetes SIGs agent-sandbox | Ц / H + D | Controller lifecycle, isolation runtime, network policy и router authorization различны. Issue263 о default policy закрыта 13.03.2026; текущую угрозу нельзя выводить из старого issue. | [Threat model](https://github.com/kubernetes-sigs/agent-sandbox/blob/main/docs/security/threat_model.md), [issue263](https://github.com/kubernetes-sigs/agent-sandbox/issues/263) |
| 33 | E2B | Ц / D | MicroVM boundary не запрещает internet автоматически; network policy отдельна. Pause/resume сохраняет state и не является wipe. | [Security](https://e2b.dev/security), [internet access](https://docs.e2b.dev/network/internet-access) |
| 34 | Daytona | Ц / D | Документы v0 latest и v2 alpha описывают разные isolation arrangements. Квалифицируется конкретная generation/tier/configuration, не слово sandbox. | [Isolation](https://www.daytona.io/docs/en/isolation/), [v2 alpha](https://www.daytona.io/docs/en/v2/isolation/) |
| 35 | Modal Sandboxes | Ц / D | Sandbox network и secret injection имеют отдельные ограничения. Проверять фактический transport, sidecars и redirect destination, а не выводить no-exfiltration из isolation. | [Networking](https://modal.com/docs/guide/sandbox-networking), [secret injection](https://modal.com/docs/guide/sandbox-secret-injection) |
| 36 | gVisor | Ц / D | Sentry уменьшает host syscall surface; in-sandbox cgroup limits между процессами не enforced. Для всего sandbox нужны host limits; межагентная fairness отдельно. | [Security](https://gvisor.dev/docs/architecture_guide/security/), [compatibility](https://gvisor.dev/docs/user_guide/compatibility/) |
| 37 | Firecracker | Ц / D | Jailer/host hardening и operator network firewall — отдельные obligations. VM не отменяет credential/API authorization, egress policy или host mitigations. | [Production host setup](https://github.com/firecracker-microvm/firecracker/blob/main/docs/prod-host-setup.md), [jailer](https://github.com/firecracker-microvm/firecracker/blob/main/docs/jailer.md) |
| 38 | SWE-ReX | У / H | Созданный container может быть недоступен controller из другого namespace. Exact deployment topology — часть execution profile, не только OS/image versions. | [Issue253](https://github.com/SWE-agent/SWE-ReX/issues/253), [architecture](https://swe-rex.com/latest/architecture/) |
| 39 | mini-SWE-agent | Ц / D | Независимые commands намеренно не сохраняют shell cwd/env. Один command-execution interface не обещает stateful-shell compatibility. | [FAQ](https://mini-swe-agent.com/latest/faq/) |
| 40 | Wasmtime | Ц / D | Async guest Future не гарантирует короткий poll; epoch/fuel не прерывают blocking host call. Native/async/sandbox не доказывают control progress. | [Async](https://docs.wasmtime.dev/api/wasmtime/index.html#async), [epoch interruption](https://docs.wasmtime.dev/api/wasmtime/struct.Config.html#method.epoch_interruption) |
| 41 | Wassette | Ц / D | Typed Wasm component→MCP tool — узкий tool ABI, не универсальный loader полных agent harnesses. Reuse нужно сопоставлять с реальным execution contract. | [Microsoft engineering post](https://opensource.microsoft.com/blog/2025/08/06/introducing-wassette-webassembly-based-tools-for-ai-agents/) |
| 42 | Dagger / container-use | Ц / D | SDK generated bindings и engine version требуют согласования. Package compatibility отдельно от уже живущего engine/resource lifecycle. | [TypeScript SDK](https://docs.dagger.io/reference/sdks/typescript/) |

### F. Fleet, sessions и account policy — 4

| № | Проект | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 43 | AWS Bedrock AgentCore Runtime | Ц / D | Session identity, compute lifetime, per-session limits и account/Region API quotas отдельны. Data-plane quota может связывать invoke/control traffic; headroom нужно квалифицировать. | [Sessions](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html), [quotas](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html) |
| 44 | LiveKit Agents | Ц / D | Agent server, job process и AgentSession различны; deployment отдельно задаёт load/admission/drain. Worker plane не получается из одного execution API. | [Server](https://docs.livekit.io/agents/server/), [jobs](https://docs.livekit.io/agents/server/job/), [deployments](https://docs.livekit.io/deploy/custom/deployments/) |
| 45 | Azure Container Apps dynamic sessions | Ц / D | Routing identifier, allocated-session cap, ready pool и cooldown различны. Повторное имя после destruction не доказывает непрерывность процесса/state. | [Usage](https://learn.microsoft.com/en-us/azure/container-apps/sessions-usage), [pool](https://learn.microsoft.com/en-us/azure/container-apps/session-pool) |
| 46 | LiteLLM gateway | Ц / D | Account RPM/TPM/concurrency/spend policy требует своего scope и multi-instance coordination. Per-Host execution cap не является глобальным account budget. | [User budgets/rate limits](https://docs.litellm.ai/docs/proxy/users), [production](https://docs.litellm.ai/docs/proxy/prod) |

### G. Storage, delivery, telemetry и точечное reuse — 6

| № | Компонент | Глубина / тип | Проверяемая граница и переносимый урок | Первичный источник |
| --- | --- | --- | --- | --- |
| 47 | PostgreSQL | Ц / D | Row lock сериализует конкурирующих writers конкретного row, не все reads/operations. Full aggregate rewrite и TOAST не равны delta-update; cost измеряется. | [Explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html), [TOAST](https://www.postgresql.org/docs/current/storage-toast.html) |
| 48 | node-postgres | Ц / D | `pool.max` ограничивает clients, а `waitingCount` отражает очередь. Aggregate replica pools и acquisition waiters требуют отдельных конечных budgets. | [Pool API](https://node-postgres.com/apis/pool), [pool sizing](https://node-postgres.com/guides/pool-sizing) |
| 49 | NATS JetStream | Ц / D | Pending ACKs, waiting requests, batch count/bytes, retention и dedup window независимы. ACK delivery не доказывает external effect exactly-once. | [Consumer source](https://github.com/nats-io/nats.docs/blob/master/nats-concepts/jetstream/consumers.md), [model deep dive](https://github.com/nats-io/nats.docs/blob/master/using-nats/jetstream/model_deep_dive.md) |
| 50 | OpenTelemetry | Ц / D | Metrics cardinality имеет budget; GenAI prompts/output требуют opt-in. Trace correlation ID не должен превращаться в неограниченный metrics label или второй output store. | [Cardinality](https://opentelemetry.io/docs/specs/otel/metrics/sdk/#cardinality-limits), [GenAI content capture](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md#capturing-instructions-inputs-and-outputs) |
| 51 | Node.js streams | Ц / D | `highWaterMark` — threshold, не hard cap. Producer обязан учитывать backpressure; destroy/EOF не доказывают доставку всех buffered bytes. | [Stream API](https://nodejs.org/api/stream.html) |
| 52 | Ajv | Ц / D | Build-time standalone validation может заменить schema predicate mechanics, но runtime helpers требуют bundling. Schema validation не заменяет byte framing, duplicate-key или protocol state machine. | [Standalone](https://ajv.js.org/standalone.html), [strict mode](https://ajv.js.org/strict-mode.html) |

## 2. Десять углублённых кейсов: факт → наш guard/test → предел вывода

Каждый кейс содержит короткое резюме первичного источника; предлагаемая проверка — наш вывод. Это не каталог «десяти неисправленных промахов». Здесь пять конкретных исправленных дефектов, одна архитектурная ретроспектива и четыре документированные semantics/limits.

### K01. OpenHands V0: coupling сделал новый deployment mode дорогим

**H, авторская ретроспектива; переработано в V1.** Статья v2 от 22.04.2026, §§3–4, связывает V0 sandbox-centric assumptions, дублирование local tools/MCP и mutable config с трудностью CLI/local use. V1 разделил SDK, tools, workspace и server. [Источник](https://arxiv.org/html/2511.03690v2).

**Наш guard/test:** pure core не импортирует serving/config/environment; новый process-free harness и другой workspace выбираются на composition edge. Изменение deployment не должно требовать форка engine. **Не доказывает:** что любое monorepo плохо, что требуются именно четыре пакета, что V1 лишён всех ошибок или что наш принятый foundation имеет V0 coupling.

### K02. Mastra concurrent resume: read-before-write не выбирает единственного победителя

**H, PR21725 merged 19.08.2026, `84a5b699`.** Два callers могли прочитать suspended snapshot и повторить downstream effects. CAS suspended→running перенесён перед execution. Сам PR сохраняет warning/старое поведение для stores без atomic update и пропускает claim, если configuration не сохраняет running. [Источник](https://github.com/mastra-ai/mastra/pull/21725).

**Наш guard/test:** гонка двух continuation commands на реальном поддержанном store; один durable winner до эффекта, проигравший получает typed conflict. Отдельно capability/config refusal. **Не доказывает:** exactly-once всех внешних effects, исправление каждого store и всех опубликованных deployments, необходимость взять Mastra или наличие этой гонки у нас.

### K03. A2A Python: cache hit не может обходить owner authorization

**H, issue1159 closed / PR1172 merged 21.08.2026, `ddbf853d`.** Subscribe/cancel находили live task по task ID до owner-aware store; для обхода требовались live task и знание ID. Fix проверяет owner store первым. Тот же PR объединяет корректировку cancel terminal state в безопасном порядке. [Issue](https://github.com/a2aproject/a2a-python/issues/1159), [fix](https://github.com/a2aproject/a2a-python/pull/1172).

**Наш guard/test:** owner/non-owner × live/parked × observe/subscribe/cancel; authorization до cache/live facet, ошибки не раскрывают чужой объект. **Не доказывает:** уязвимость всего A2A protocol, безопасность от одного opaque ID, актуальную уязвимость исправленного main или аналогичный обход у agent-runtime.

### K04. Dapr timers: исправление HoL выбрало другой resource tradeoff

**H, PR10145 merged 03.07.2026, `8c0b37db`.** Синхронный callback общего processor задерживал timers других actors. Финальный commit `d774f9a` заменил первоначальный bounded pool на **unbounded per-actor loops**; serial order внутри actor сохраняется. Позднейший commit добавил reaping idle loops. Старые title/body не описывают финальный cap. [PR](https://github.com/dapr/dapr/pull/10145), [redesign](https://github.com/dapr/dapr/commit/d774f9a785faf647615db3736a4845f1f019a46b).

**Наш guard/test:** stuck data callback одного owner не блокирует чужой control/cleanup progress; одновременно измеряются aggregate live resources и teardown. **Не доказывает:** что финальный Dapr использует bounded pool, что unbounded concurrency всегда неправильна или что per-owner serialization сама даёт fairness/10k capacity.

### K05. SWE-ReX: успешный create не доказывает transport reachability

**H, issue253 closed completed 06.10.2025 в `e6d38e2`.** В containerized controller default localhost указывал на другой namespace: workload container создавался, RemoteRuntime connect истекал. Исправление сделало Docker internal host configurable. [Issue с timeline](https://github.com/SWE-agent/SWE-ReX/issues/253).

**Наш guard/test:** exact topology Host/keeper/daemon, transport endpoint и host mount-source namespace названы в profile; реальный E2E читает непустой mount и получает protocol readiness. Неподдержанная topology не получает permissive fallback. **Не доказывает:** что любой Docker-in-Docker неработоспособен, что баг остаётся открытым, что нужно реализовать все topology либо автоматически распознавать конфигурацию без наблюдаемых данных.

### K06. AI SDK WorkflowAgent: durable wrapper потерял approval provenance

**H, issue19964 closed и PR19976 merged 31.08.2026, `11109ae0`.** Core поддерживал signed approvals, wrapper не передавал эту возможность через durable replay/UI transformations. Fix добавил signing/verification внутри steps, binding к approval/tool/input и сохранение signatures без сериализации raw secret. [Issue](https://github.com/vercel/ai/issues/19964), [PR](https://github.com/vercel/ai/pull/19976).

**Наш guard/test:** выданное approval → преобразование/UI → disconnect/replay → consume; missing/tampered/input-mismatch/expired/revoked отклоняются до эффекта. **Не доказывает:** auth/CSRF bypass всего SDK, текущую unpatched vulnerability или необходимость HMAC для каждого trusted in-process callback. Требуется provenance и точная binding/authority, механизм зависит от trust boundary.

### K07. Agno: store-scoped fencing не исключает повтор tool effect

**D, официальная rolling documentation, прочитана 26.10.2026; не баг.** Queue `max_attempts>1` повторяет run с начала, включая уже исполненные tools; default 1 рекомендован для side effects. Attempt counter fencing отвергает late writes старого worker в поддержанной конфигурации. Queue store и session store различаются: при non-Postgres session store session/run rows теряют это fencing и running-state persistence; queue acceptance и terminal error persistence продолжают работать. Это documented backend limit, не новая vulnerability. Submission idempotency — отдельный слой. [Источник](https://docs.agno.com/agent-os/background-execution/durable-queue).

**Наш guard/test:** fake tool совершает effect, теряет ACK до checkpoint; worker loss не разрешает blind repeat. Сохраняется query/idempotency/unknown path владельца эффекта. **Не доказывает:** что Agno скрывает эту семантику, что fencing бесполезен, что retries всегда запрещены либо что локальный claim даёт external-effect exactly-once.

### K08. OpenClaw: security claim начинается с поддерживаемой trust class

**D, официальная trust-model documentation, прочитана 26.10.2026; не уязвимость.** Один gateway рассчитан на single operator или взаимно доверяющую команду. Operator roles — guardrails внутри этого scope; session key — routing. Для adversarial users указаны отдельные gateways/host users. [Источник](https://docs.openclaw.ai/gateway/security/trust-model).

**Наш guard/test:** каждый profile называет TCB, unit of isolation и поддержанную tenancy; separate user/tenant model не возникает из branded IDs. Отрицательная проверка чужого scope относится именно к обещанному threat class. **Не доказывает:** tenant isolation bypass в поддержанной OpenClaw модели или необходимость VM для cooperative in-process components нашего SDK.

### K09. Temporal: closed-ID protection имеет retention horizon

**D, official workflow identity docs, прочитаны 26.10.2026; не баг.** Workflow ID уникален среди открытых executions в namespace. Reuse policies для закрытых executions применяются к retained records; Reject Duplicate не является бессрочным business deduplication ledger. [Источник](https://docs.temporal.io/workflow-execution/workflowid-runid).

**Наш guard/test:** retention продукта на command identity, heavyweight output и executable/recovery assets задаётся раздельно. После compaction/restore старый command ID не создаёт новый dispatch там, где продукт обещал долгую deduplication. **Не доказывает:** потерю retained Temporal data, нарушение его контракта, требование хранить всё вечно или безопасный replay внешнего эффекта одним workflow ID.

### K10. Jupyter: idle и полное окончание output — разные утверждения

**D, authoritative messaging spec 5.5, прочитана 26.10.2026; не баг.** Shell, IOPub, control и heartbeat разделены. Спецификация прямо допускает asynchronous output после idle; обработка таких out-of-order сообщений не полностью определена. Версия protocol отдельно от package jupyter_client 8.10.0. [Источник, Kernel status](https://jupyter-client.readthedocs.io/en/stable/messaging.html#kernel-status).

**Наш guard/test:** harness сообщает foreground completion, затем выпускает late output при stall/close; profile явно допускает/отклоняет его и не производит complete-output receipt из одного idle/reply. **Не доказывает:** потерю данных Jupyter, необходимость ZeroMQ или отдельных физических sockets у нас. Раздельный logical control progress можно доказать выбранным другим transport.

## 3. Синтез для greenfield foundation: что действительно следует из карты

Это **I — архитектурные выводы**, а не двадцать новых обвинений в technical debt. Существующие accepted ownership/fencing/recovery contracts следует сохранять; bounded ordinary delivery не обязана реализовать весь будущий target за один cutover.

| Отраслевой урок | Применимая граница foundation | Достаточное доказательство, когда появляется реализация |
| --- | --- | --- |
| Смена модели, tool executor, harness и environment — разные изменения | Малые owner capabilities; provider DTO/profile-specific facts за adapter; AE сохраняет session/execution authority | Process-free harness falsification; реальные неподдержанные semantics дают refusal, не fake process receipt |
| Replayable workflow не атомарен с произвольным внешним эффектом | Единственный владелец разрешения на dispatch; UNKNOWN и query/reconciliation; outer workflow не получает независимое retry authority | Effect succeeded/ACK lost; duplicate resume; restart/restore до/после durable accept |
| Locator, routing key, cursor, incarnation и authority не взаимозаменяемы | Session/operation/generation/host-boot и cursors принадлежат своим owners; auth-before-live facet | Cross-scope live/parked operations; same locator/new incarnation; replay cursor другого representation |
| Human wait — состояние/решение, а не бесконечный Promise | AE technical interaction lifecycle, RS authorization, product business approval flow; finite live wait либо explicit parking/retained custody | Revoke/cancel/expire до позднего approval; crash между issuance и reply; никакого revived effect |
| Один per-attempt limit не ограничивает fleet | Count preparing/running/closing/waiting readers и bytes; Host/storage/provider-account/deployment budgets раздельны | Mixed load + cancellation/close, slow append, waiting acquisition burst; staged измерение выбранного tuple |
| Foreground result не является output/resource settlement | Profile-specific output admission/drain, native custody evidence, retained cleanup debt | Late output, output gap, disconnected reader, stalled store, автономный deadline и truthful readback |
| Срок хранения результата не равен сроку dedup/recovery | Раздельные retention policies; последний compatible decoder/query/cleanup path живёт до разрешения obligations | Compaction и restore rehearsal; unresolved old-profile debt препятствует небезопасному retirement |
| Isolation, auth, network, quota и packaging — разные гарантии | Profile указывает TCB/topology/native tuple, credential destination и физические limits; язык/VM не подменяют контракт | Native E2E чужого scope/control channel, mounts, broker redirects, stop/debt; measured density отдельно |
| Reuse уместен для механики с совпавшими constraints | Mature parser/schema tooling — private implementation choice; domain invariants/release policy остаются owner-owned | Packed offline/browser import; independent boundary vectors и effect/lifecycle oracles |

Нельзя заключить, что agent-runtime «лучше 52 конкурентов». Системы обслуживают разные workloads, tenancy и failure domains; документация и issue histories имеют разную глубину. Здесь нет общего benchmark, performance ranking или одинакового conformance test. Правомерный результат — карта известных tradeoffs, выбранные инварианты и план квалификации собственного deployment.

### Уточнения восстановления, принятые после независимой критики

- **Rebuilt history и occurrences.** [ACP v2 migration](https://agentclientprotocol.com/protocol/v2/migration) сохраняет Draft status v2 и предупреждает, что agent/thought IDs могут меняться при reconnect/restart. Наш вывод: stable occurrence replay и reconstructed snapshot/history — разные capabilities; reset/mapping не разрешают text dedup или выдуманный complete drain. В main §7.2 указан конкретный old-live/rebuilt/new-identical case.
- **Offset и состояние представления.** [Workflow SDK](https://workflow-sdk.dev/docs/ai/resumable-streams#mid-part-resumes) документирует, что ненулевой start index может оказаться внутри открытого logical part. Наш вывод: resume contract включает representation/version и необходимое reducer state либо безопасную boundary/full replay. Это отдельный источник от signed-approval PR K06; ни исторический дефект, ни исправление всех client versions из этого документа не выводятся.
- **Сохранённое решение и живой callback.** [Letta App Server](https://docs.letta.com/self-hosting/app-server/protocol-lifecycle) удаляет connection-owned approvals/tool callbacks при disconnect. Наш вывод: AE request связывается с конкретной continuation incarnation, когда профиль зависит от неё; durable approval acceptance не равна подтверждённому enforcement. В main §5.2 определены current-pending proof либо reissue/refusal, без автоматического повторения accepted input.

Это D → I: documented upstream semantics → наши минимальные contracts/tests для соответствующего G3 consumer. Не добавляем universal history, checkpoint service, callback manager или новую native authority.

## 4. Дополнительные механизмы масштабирования и модульности

Это целевые сопоставления первичных источников, не дополнительные «агентные фреймворки» в счётчике 52 и не перечень новых обязательных зависимостей.

| Источник и установленный факт | Наш вывод / действие | Граница вывода |
| --- | --- | --- |
| [Kubernetes client-go leaderelection](https://github.com/kubernetes/client-go/blob/master/tools/leaderelection/leaderelection.go) прямо не гарантирует fencing | F12: stale worker после pause/lease loss должен встретить проверку у получателя эффекта или независимо enforced cutoff. Тест приостанавливает его между последней проверкой и эффектом | Leader election полезен для coordination; не дефект Kubernetes и не основание дублировать его собственным consensus |
| [PostgreSQL 18 warm standby](https://www.postgresql.org/docs/18/warm-standby.html) допускает потерю acknowledged transactions при async failover; [failover](https://www.postgresql.org/docs/18/warm-standby-failover.html) требует исключить возврат former primary | F03/F14: HA/RPO profile охватывает accepted effect identity. После promotion/restore до acceptance прежний внешний эффект не повторяется автоматически | COMMIT локального primary не доказывает cross-failure-domain durability; это deployment choice, не «сломанные транзакции PG» |
| [Temporal priority/fairness](https://docs.temporal.io/develop/task-queue-priority-fairness) документирует scope partitions, версии, restart и невозможность вытеснить уже начатую работу | C0–C3 квалифицируют собственную fairness по resource vector, возрасту и tenant skew; dispatch-count не выдаётся за CPU/token/spend fairness | Не утверждаем глобальное starvation freedom у чужой системы или что нужен её scheduler |
| [Backstage extension points](https://backstage.io/docs/backend-system/architecture/extension-points/) связывает конкретное extension API с plugin owner; [AWS SDK v3](https://github.com/aws/aws-sdk-js-v3) поставляет modular clients и curated exports | Узкие owner contracts и независимые tarballs; небольшой facade удобен, если не скрывает lifetime, whole framework и private imports | Количество пакетов не переносим как норму; локальное разбиение приложения не обязано совпадать с публикацией |
| [HashiCorp go-plugin](https://github.com/hashicorp/go-plugin) описывает отдельные процессы и local reliable-network assumptions | Executable boundary, transport и threat assumptions указываются явно. Local plugin protocol нельзя без проверки считать WAN worker protocol | Process boundary сама не гарантирует hostile containment или distributed retry semantics |
| [OTel stability](https://opentelemetry.io/docs/specs/otel/versioning-and-stability/) различает caller API и plugin implementer obligations | SDK caller и внешний автор adapter компилируются отдельными cases; public implementer promise имеет своего owner и compatibility window | Не принимаем чужой LTS срок и не публикуем private S2 conformance |
| [Restate versioning](https://docs.restate.dev/services/versioning) закрепляет deployment для исполнения; shared Virtual Object state переживает версии | Exact execution tuple плюс отдельная shared-schema compatibility. Drain, version switch и retained recovery проверяются независимо | Не принимаем Restate как dependency и не превращаем immutable endpoint в гарантию external-effect exactly-once |
| [Node exports](https://nodejs.org/api/packages.html#package-entry-points), [TS project references](https://www.typescriptlang.org/docs/handbook/project-references.html), [TS performance](https://github.com/microsoft/TypeScript/wiki/Performance) дают средства public/build boundaries с собственным overhead | Настоящие packed imports; measured changed-leaf/public-contract build fan-out до добавления новых projects/cache/tools | Никакого обещания million-LOC performance или обязательного числа TS projects по старому примеру |
| [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/), [provenance](https://docs.npmjs.com/generating-provenance-statements/), [SLSA v1.2 verification](https://slsa.dev/spec/v1.2/verifying-artifacts) различают artifact identity и проверку trusted source/builder/expectations | Release admission проверяет разрешённую identity; data artifact требует отдельного caller authorization. Используем поддержанную existing release route | Signature/digest не означает safe code, permission на запуск или поддержку provenance в любой private/public конфигурации |

## 5. Trust и два точно ограниченных security кейса

[Node Permission Model](https://nodejs.org/api/permissions.html) прямо не предназначен для malicious code. Следствие для нас: trusted in-process TS modules входят в TCB Host, разделяют ambient authority и failure scope. Borrowed ports, type checking и package exports полезны для архитектурной дисциплины, но не являются hostile-plugin sandbox. Rust/Go FFI в том же процессе также не создаёт изоляцию.

[MCP authorization 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) требует intended-audience checks и запрещает token passthrough; [security guidance](https://modelcontextprotocol.io/specification/latest/basic/security_best_practices) рассматривает confused deputy. Для первого соответствующего remote среза разделяем runtime caller grant, tool-server authorization, provider credential и разрешение spawn. Это не предложение строить OAuth service для подходящего private inherited FD.

### K11. Wasmtime HTTP: разрешённый proxy менял фактический destination

**H, исправлено.** [GHSA-5qpp-g3j2-8frx](https://github.com/bytecodealliance/wasmtime/security/advisories/GHSA-5qpp-g3j2-8frx), опубликован 14.10.2026: absolute-form request target мог указывать другой host, если разрешённая connection authority являлась forwarding proxy/gateway. Исправлено в **36.0.18, 48.0.6, 49.0.3**.

**Наш guard/test:** выбранный credential broker согласует URL, request target, Host/authority, redirect/proxy и фактического получателя PA secret. При существовании raw/proxy path проверяется conflicting absolute target и разрешённый positive case; при невозможности представить этот path достаточно зафиксировать это свойство. **Предел:** public egress сам по себе не является bypass; это не обнаруженная уязвимость нашего runtime и не запрет legitimate private provider origin. Credential-free public egress и PA-approved private upstream сохраняют применимую RS final-dispatch/redirect authority; profile/network и PA route не расширяют workload egress policy сами по себе.

### K12. Wasmtime filesystem: patch/platform входят в обещанную границу

**H, исправлено.** [GHSA-m9f7-9w4p-gv38](https://github.com/bytecodealliance/wasmtime/security/advisories/GHSA-m9f7-9w4p-gv38), опубликован 14.10.2026: trailing-slash symlink rename позволял escape на **macOS/FreeBSD**; advisory явно исключает **Linux/Windows**. Исправлено в **36.0.18, 48.0.6, 49.0.3**.

**Наш guard/test:** hostile-execution claim привязан к exact platform/patch/backend и filesystem policy. Тест другого kernel/path не становится доказательством выбранного tuple. **Предел:** это не дефект нашего Linux native target, не аргумент против любого Wasm и не автоматическое разрешение обновить pinned dependency.

[Wasmtime security](https://docs.wasmtime.dev/security.html), [epoch interruption](https://docs.wasmtime.dev/api/wasmtime/struct.Config.html#method.epoch_interruption) и [Module deserialize](https://docs.wasmtime.dev/api/wasmtime/struct.Module.html#method.deserialize) дают ещё три constraints: host imports входят в доверенную границу; guest CPU budget не прерывает blocking host call; compiled-native cache принимается только из trusted artifact path. Wasm можно выбрать для ограниченного tool ABI, но нельзя обещать совместимость со всем CLI/SDK harness или создать второй custody journal. Текущая API-документация `51.0.0-dev` и опубликованный `50.0.0` от 20.10.2026 — разные факты, не наш adopted pin ([releases](https://github.com/bytecodealliance/wasmtime/releases)).

## 6. Что действительно установлено в нашем baseline

Все пути ниже относятся к исследованному SHA `518f1449acf6dda793662783ec9d918d4007c563`, а не будущей S2 реализации. Для удобства ссылки закреплены на этот commit.

| Наблюдение / статус | Exact source | Следствие для плана |
| --- | --- | --- |
| **Статический codec counterexample:** raw output cap 2 000 000 UTF-8 bytes, encode без конечного encoded cap, decode ceiling 8 388 608 bytes | [codec](https://github.com/agent-teams-ai/agent-runtime/blob/518f1449acf6dda793662783ec9d918d4007c563/packages/contexts/agent-execution/src/features/contained-agent-turn/adapters/outbound/postgres/ordinary-state-codec.ts), [validation](https://github.com/agent-teams-ai/agent-runtime/blob/518f1449acf6dda793662783ec9d918d4007c563/packages/contexts/agent-execution/src/features/contained-agent-turn/domain/ordinary-validation.ts), [limits](https://github.com/agent-teams-ai/agent-runtime/blob/518f1449acf6dda793662783ec9d918d4007c563/packages/contexts/agent-execution/src/features/contained-agent-turn/domain/contained-turn-limits.ts) | 2 000 000 U+0001 кодируются в JSON string размером 12 000 002 bytes ещё без envelope. F08 требует roundtrip всех admitted states и bound до mutation SQL |
| **Арифметика, не benchmark:** cancellation poll interval 250 ms при fast active flight; per-flight overlap guard | [ordinary engine](https://github.com/agent-teams-ai/agent-runtime/blob/518f1449acf6dda793662783ec9d918d4007c563/packages/contexts/agent-execution/src/features/contained-agent-turn/application/ordinary-engine.ts) | 10k одновременно polling flights дают номинально 40k read starts/s только при достаточной скорости; skipped ticks/stalls меняют результат. Измерить policy до fleet claim |
| **Новая acceptance refinement, не найденный production outage:** aggregate pending/owned/waiter bounds | [S2 brief](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md), [capacity plan](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/capacity-admission-delivery-plan.md) | Reserve future obligation до acceptance; pool token до underlying settlement/dequeue; bounded control progress |
| **Already covered:** neutral refs/profiles, P599 independent checks; native single-owner custody; retained recovery; shared-login refresh race | [v3](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-plan.md), [S2](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md), [S3–S5](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s3-s5-features-host.md) | Проверить конкретные signatures/paths. Не объявлять уже описанные protections отсутствующими и не заводить второго owner |

Codec результат получен чтением source branches и чистым вычислением размера JSON. Imported production codec fixture, PG/Codex trajectory и native/provider эксперимент **не выполнялись**. Transport cap 1 MiB может исключать именно эту provider trajectory; этого недостаточно, чтобы убрать source-level roundtrip obligation. Terminal headroom — требование нового формата, не второй доказанный incident. У каждой операции собственный row; baseline не доказывает один global row lock или сломанную производительность нового S2.

## 7. Правила, которые переносятся в документацию и acceptance

| Не допускать | Что фиксируем вместо этого | Где проверить |
| --- | --- | --- |
| Общий BaseAgent/manager, знающий все providers/stores/deployments | Consumer-owned capability, adapter и выбранный profile | F01, S2/S4 process-free falsification |
| Повтор effect после неизвестного ACK под видом retry доставки | Stable semantic identity, proof of non-acceptance либо reconciliation | F03/F04; ordinary one-shot и broader ADR scope раздельно |
| Новый execution slot после COMMIT без вместимости | Reserve до acceptance либо owner-atomic bounded backlog | F05–F07, C0–C3 |
| Timeout очищает только Promise, но не IO очередь | Actual waiter accounting и late result cleanup | F06, реальный driver/fault fixture |
| Accepted state невозможно прочитать/завершить | Encoded envelope и bounded terminal/reconcile growth | F08, pre-mutation vectors |
| Lease/heartbeat/opaque ID заменяют authorization/fencing | Target-side authority или independent cutoff; auth до cache/live | F09/F12/F16 |
| Foreground completion превращается в «всё доставлено и освобождено» | Раздельные execution/output/reader/custody facts | F02/F11, native exact E2E |
| Обновление стирает dedup/recovery horizon | Раздельные retention, migration, support и rollback contracts | F13/F14, restore/retirement cases |
| Количество replicas заменяет capacity доказательство | Суммарные budgets и exact mixed-load campaign | F15/F18, fleet charter |
| Подпись/контейнер/язык дают автоматическое доверие | Explicit trust class и authorized executable/data boundaries | F10/F16/F18, selected profile tests |

## 8. Точный upstream delta для существующей модульной основы

Это отдельное чтение Get Modular, уже выбранной reusable основы, не новый участник сравнительного agent-runtime benchmark. October 20 planning baseline — `077434e34d75506a610bc9271f8b5b9d5718c876`. Проверенный upstream main на 26.10.2026 — **`b1866ac5328231b7fe1d63ed136e7a905a2facc1`**, CMS blob **`df4eff7235ac781ec574903c6b2aec13bcd7bfaa`** ([точный CMS](https://github.com/agent-teams-ai/get-modular/blob/b1866ac5328231b7fe1d63ed136e7a905a2facc1/docs/architecture/common-assembly.md#consumer-module-standard)). Installed adoption и эти две research/planning revisions не смешиваются.

- [ADR-0039](https://github.com/agent-teams-ai/get-modular/blob/b1866ac5328231b7fe1d63ed136e7a905a2facc1/docs/decisions/0039-retain-observation-load-drain-until-its-run-settles.md), accepted 21.10: unfinished Observation loader после escalation остаётся pending и удерживает dependencies до settlement, включая finally. Abandon завершает ожидание caller, а не cleanup. Сохраняется original close flight; повтор cleanup ради ожидания не нужен.
- [ADR-0041](https://github.com/agent-teams-ai/get-modular/blob/b1866ac5328231b7fe1d63ed136e7a905a2facc1/docs/decisions/0041-preserve-complete-feature-maps-with-descriptor-unions.md), accepted 23.10: concrete descriptor-derived feature maps используют complete unions и отдельный `CapabilitiesOf<ImportedContracts>` base для каждого источника. Один combined union может скрыть value/revision collision. Existing manual maps поддерживаются; это не новый type framework и не automatic compiler patch adoption.
- Source manifests показывают Assembly 0.7.0, Resources 0.2.1, Observation 0.2.0. **Npm archive/release qualification здесь не проверена**. Source version не является installed/published artifact evidence.

Действие: P7a/N2 проводят exact delta review и registry/archive verification перед affected module adoption; owner обновляет profile/evidence/checks согласованно. Чтение current main не меняет runtime pin и не блокирует независимые pure S1/S2 libraries.

## Limitations

Это design evidence, а не production qualification, security certification или полный аудит всех ошибок индустрии. Исторические fixes не доказывают, что каждый опубликованный/установленный выпуск уже исправлен; rolling documentation не фиксирует artifact hash. Реальные benchmarking, installed-version audits и native/PG/provider failure campaigns относятся к реализации конкретного среза. Рекомендации проверяются по их инвариантам; чужой бренд не является доказательством нашего преимущества.

Актуальность moving sources — дата чтения 26.10.2026. Перед adoption сверяются exact published artifacts, platform, лицензии, known advisories и совместимость с собственным контрактом. В этом исследовании pins, accepted ADR и frozen contained не изменены.


## Cross-harness continuity, native session affinity and switching UX — 2026-12-01

### Scope and evidence

Owner request: change coding agents, harnesses and models during long-running
work while preserving the user's interaction, Work and workspace; prioritize
simple UX, Clean Architecture, SOLID, DDD, DRY and independently reusable
Runtime. Trigger: [Erwin Wu / T3 Code](https://x.com/erwinwu000/status/2127768178160013793).
Reviewed 2026-12-01 against the greenfield agent-teams-ai organization, not
legacy Desktop. This dated addendum preserves the historical study and
original imported evidence unchanged. S = pinned source inspected; D =
rolling official documentation observed on this date; I = design inference;
U = unknown/unqualified. No upstream or product tests, real inference,
credentials, benchmark or independent reviewer ran. A source-inspected test
is not an executed test. Research is not an accepted ADR or implementation
authorization.

### Industry survey: mechanisms and counterexamples

| System | Evidence and useful mechanism | Limits / consequence |
| --- | --- | --- |
| T3 Code (S1–S4) | Durable app thread, provider threads, delta-since-target-last-seen and full-history strategies; budgeted attributed history, omission references, explicit delivery state around native injection | Most direct reference. Native reasoning, raw tool state and attachments are not portable history. Covered run range does not mean each item was delivered. Unknown injection must not cause blind repeat of accepted work. |
| Paseo (S5–S7) | Durable agent survives close/reopen; opaque native persistence, close before replacing; cleanup failure retains old runtime; avoids duplicate history hydration; portable fork and idle process eviction | Startup resume is opt-in and best effort, with documented lost/duplicate continuation window. Borrow lifecycle and fork UX, not weaker recovery semantics. |
| Orca (S8) | Handoff to fresh CLI session using bounded prior transcript; original remains untouched; distinct account/restart UI | Simple portable baseline, not same-session resume or transfer of execution authority. |
| Codex App Server (D1) | Explicit thread resume/fork, history pagination, native history injection; model-provider mismatch prevents ordinary resume, fork may use new provider; model change warning | Separate native thread, provider, model and product conversation. Verify exact account, binary, profile and tool compatibility; native injection is not inherently idempotent. |
| Claude Agent SDK (D2) | Explicit resume by session ID, fork; conversation persistence differs from filesystem checkpoints | Never select most-recent session implicitly for a multi-agent product. Session resume does not restore workspace or undo effects. |
| ACP v1/v2 (S9–S10) | Negotiated capabilities, load versus resume and replay; v2 distinguishes current activity from replay and allows agent-specific retention/concurrent connection behavior | Protocol not a universal cross-harness state format; resume need not imply idle. Qualify exact version. Do not require ACP of every harness. |
| Pi (D3–D4) | JSONL session tree, active branch reconstructs model context; same-harness model changes; router distinguishes virtual selection from physical dispatch | Useful for model switching inside a harness. Cache misses, signatures and translation remain profile-dependent; cannot replace native external CLI sessions. |
| OpenHands SDK (S11–S12) | Persisted conversation, event log, agent config/workspace; validates agent type and historical tool compatibility, permits certain LLM/config changes | Compatibility by evidence, not vendor name. Revoked permissions must still be enforced; may require fresh session. |
| OpenAI Agents SDK (D5) | In-process specialist handoff; history filtering; delegation as a tool distinct from transfer | Useful for role changes and input selection, not whole external harness migration. Server-managed history/filter limits apply. |
| Letta (D6–D7) | Durable agent/conversation, reconnect/replay, controller-owned product state; connection-owned approval/tool callbacks can disappear on disconnect | Stored IDs or prior approvals cannot resurrect callbacks. Reconcile/reissue current exact interaction. |
| OpenCode SDK (D8) | Embedded owned host, network and in-process boundaries, separate session/worktree API and cleanup | Confirms no universal PID/stdio requirement. Native continuation and configuration require exact version qualification. |
| LangGraph (D9, S13) | Checkpointed graph state, separate long-term store; replay completed tasks subject to deterministic/idempotent boundaries | Borrow distinction, not another graph engine. No opaque external process stack migration. |
| Google ADK (S14) | Workflow resume via events; explicitly warns tools may execute more than once and stopped workflows cannot be modified before resume | Direct counterexample to assuming checkpoint/replay means safe hot swap. |
| Temporal (D10–D11) | Workflow history, Activity lifecycle and idempotent Activity recommendation | Existing Orchestrator mechanism where applicable; no duplicate workflow engine in AR. Not native session state or exactly-once external effects. |
| OpenAI caching (D12–D13) | Compatible unchanged prefix can reuse cached model computation | A native session reference does not guarantee a cache hit. Never prioritize caching over correctness, policy or required context. |

T3 Code deeper read: at exact indexed commit
`4374266d290a4bb35075be9835b00cccd5c9309a`, the preparation service
builds delta/full strategies and source ranges; the budget helper reserves
metadata space, selects intact history, tracks omissions and distinguishes
history from new instructions. The delivery module records pending before
native injection, then injected/inline, and raises an uncertain-delivery
error rather than repeating into the same native thread. An upstream
ProviderSwitch integration test excerpt asserts delta versus full strategy
and covered ranges; it was not executed. The old V2 lifecycle document path
was unavailable at a later queried commit, so use the exact source links,
not a moving historical design page. Replacing a native thread after an
uncertain context injection does not authorize replay of an accepted user
operation or unknown tool effect. Its UI documentation advises restating
critical constraints in long histories; our owner-managed mandatory facts
need stronger guarantees. Do not copy T3's DTOs, token constants, Effect
services or database schema into our domain.

### Alternatives compared on one scenario

Common case: one logical participant and linear conversation/Work, one
workspace, completed turns A1/A2 in harness A, B1/B2 in B, then A3; lost
context ACK and restart. U/R/C = usefulness, attainable reliability with
guards, complexity (10 most). Ordinal engineering judgment, not benchmark.

| Approach | U/R/C | Tradeoff and decision |
| --- | --- | --- |
| Fresh session + full replay | 6/6/3 | Simple for short chats; repeated tokens, context overflow, native state loss. Keep bounded option. |
| Fresh session + generated summary | 7/5/4 | Compact, but lossy, nondeterministic, cumulative drift and cost. Optional augmentation only. |
| One internal harness with model router | 8/8/4 | Excellent same-harness switch; cannot replace whole native Codex/Claude/OpenCode behavior. Use when supported. |
| Universal native-state conversion | 5/3/10 | Opaque signatures, callbacks, tools and incompatible state. Reject as default; exact supported import only. |
| Native resume only | 7/8/4 | Great native continuity, insufficient if expired/incompatible. Preferred when qualified. |
| Native affinity + bounded portable continuation + safe transition | 10/9/7 | Best multi-harness fit; requires coverage/compatibility/recovery contracts. Recommended candidate. |
| Parallel agents in independent branches/workspaces + explicit merge | 8/7/7 | Useful for alternative approaches or review; not a linear switch. Separate fork/delegation feature. |

Prefer native reuse with verified compatibility; portable fresh session when
not available. An initial simple portable implementation can precede native
affinity optimization. Never require all adapters to implement all strategies.
Fallback after uncertain dispatch is a recovery decision, not normal retry.

### Apply to current Agent Teams architecture

Pinned owner baselines O1–O5: Runtime F01 separates harness, protocol, model,
environment; section 5.1 already separates new binding, compatible resume
and explicit cross-harness import/export with known losses. Only first is
required in bounded delivery. Runtime has session/generation/fence and
unknown-operation recovery. Orchestrator has ContextLineage, immutable
ContextManifest, required-content fit and materialization evidence; broader
provider switching and full Conversation explicitly deferred. Run
Orchestration has stable RunParticipant, ParticipantActivation, immutable
RunPlanVersion and ManagedRuntimeBinding. No reason to rewrite these owners.

| Owner | Candidate extension | Must not own |
| --- | --- | --- |
| Work Coordination | Stable Task/Work, requirements, checkpoints, results, owner-authorized references | Provider/transcript state |
| Conversation owner (resolve through existing domain discovery; do not create context prematurely) | Product-visible history, stable occurrence/branch identity, provenance, retention | Runtime authority or provider DTOs |
| Agent Context | Existing ContextLineage/Manifest: mandatory authorized facts, selected history, artifact refs, omissions/revocation | Native session store or Work mutations |
| Run Orchestration | Switch intent, desired vs effective target, durable coordination, cutoff/cancel and fallback policy; preserve budget/Work | Native IDs, private fences or provider algorithm |
| AR Agent Execution | Native binding, continuation, configuration, context application evidence, technical lifecycle/operation/generation/custody | Product Run/Task/Team, product history or routing policy |
| Provider Access/Runtime Security | Exact credential generation, route/grant, placement and disclosure authorization | Inherited grants solely from saved session |
| Provider adapter | Supported native resume/import/configuration, rendering and evidence; typed unsupported | Business rules or direct domain-store mutation |
| Desktop/Web/CLI/API | Shared headless commands and projections; picker and accessible status | Driver invocations or UI-owned transition state machine |
| Platform | Hosted entitlement, placement and product authority | Another switch coordinator or token mirror |

One logical conversation can outlive one Run. AR v1 session allocation is
permanently scoped to at most one independent Run; do not silently reassign
it. Current technical session has a current binding. Compare (a) separate
technical RuntimeSessions per retained compatible affinity under the same
Run, explicitly suspend/cut off old before admitting next, (b) reviewed
successor to allow retained historical bindings inside one runtime session.
Prefer (a) if existing admission/custody can prove single active writer
across sessions. If not, resolve authority contract before implementation.
Orchestrator stores opaque runtime handles, not provider-native IDs. Preserve
occupancy and existing cutoffs. Retaining session identity is not retaining
execution permission or a process.

Standalone AR users can supply their own context and desired configuration
through narrow versioned ports without Orchestrator dependency. Reuse AE,
PA, RS, Operations and consumer-owned ports. Get Modular composes capabilities;
LMU module replacement is a separate lifecycle from agent switching.
No new scheduler, database, broker, global event store, context framework
or microservice. Do not introduce a package until a repeated independently
useful mechanism is proven. SRP/DDD: one owner per invariant. ISP: capability
ports for actual consumers (inspection, resume, context application, control).
OCP: add adapter/profile without provider-name branches in core. LSP:
unsupported/unknown honest typed outcomes, not no-op success. DIP:
infrastructure adapts domain ports. DRY: avoid duplicated domain policy, not
force unrelated product and technical facts into a mega-session.

### Context and continuation contracts

Separate six axes: same-harness model/effort, model provider/account, entire
harness, Agent Definition/role/participant, environment/workspace, and
fork/delegation. Different identity and authority consequences; do not
implement all at once. Capability facts may express native resume,
same-session model configuration, context injection without work, portable
initial input, fork, interrupt/drain, receipt strength and replay semantics.
Bind support to exact adapter/binary/protocol/model/account/profile, native
binding incarnation, location/workspace and compatibility revision. Actual
permission is independent. Unknown support is not supported.

Context composition (proposed, not wire schema):
1. Include current authorized mandatory requirements, Work snapshot and
   acceptance criteria, policy/instruction revisions and unresolved obligations.
   If not fit or not disclosable, explicitly refuse or remediate. A summary
   never replaces these facts or durable effect/approval state.
2. Select relevant intact messages and historical results/artifact refs with
   stable provenance. Do not replay foreign executable tool calls as work.
3. Add bounded optional history or provenance-bearing summary; keep omitted,
   redacted and unavailable distinctions. Scoped paginated retrieval checks
   authorization at read time; not substitute for mandatory content.
4. Separately reserve new user message/attachment capacity; never silently
   shorten new prompt. Use provider-specific rendering/size estimates.
5. Keep native state opaque and provider-owned. Reasoning signatures,
   credentials, live callbacks and approval handles do not port by default.

One high-water mark suffices only for a fully applied contiguous prefix.
Example: A knows 1–3, B adds 4–9, A receives only 4 and 9. Cursor 9 cannot
prove 5–8 applied. Use considered-through separately from confirmed
coverage, plus bounded included ranges/IDs or immutable coverage-manifest
reference and explicit gaps/reasons. Tie receipt to exact binding incarnation
and context basis/revisions. Keep output replay cursor, UI read cursor and
context application progress distinct. Reuse existing manifest/evidence
storage, bound retention; do not create universal per-message replication.

Persist stable application identity and payload digest before sending.
Sent, accepted, technically applied, and unknown differ; even applied does
not prove model understanding. Advance confirmed coverage only with actual
profile evidence. Unknown ACK: reconcile or fresh binding only once old
effects/authority are safely resolved. Do not repeat accepted user input.
History replay on reconnect must not become new user/tool work. Deduplicate
original occurrence identity (identical text can be intentional), not text
hash. Derived handoffs reference original material; never recursively ingest
handoff-of-handoff as new history. Branch/clear, revisions, changed tools or
revocation invalidate appropriate coverage even at unchanged message ordinal.
Fresh clean state may be necessary after revocation; cannot erase already
disclosed provider data retroactively. No cross-tenant/account/workspace
disclosure by locator match.

### Transition and UX

Default first slice: completed-operation boundary, same Work/workspace, one
active actor. Mid-operation "switch now" requests interruption and truthful
cutoff, not arbitrary migration of a native stack.

- Persist user/policy intent and expected revision; preflight target
  capability, authorization, budget, account, workspace and disclosure.
- If active, default to after current step/turn; optionally request stop-now.
  Distinguish desired target and actual executing target; unresolved effects,
  child work or custody prevent conflicting action-capable successor.
- Resolve compatible retained binding or prepare new; assemble immutable
  context basis; existing generation, cutoff and admission contracts own
  authority change. Apply context under exact permitted scope and validate
  readiness, not simply process liveness.
- Persist actual outcome and visible timeline marker. Failure before cutoff
  leaves old state; after cutoff remains paused/recovery-needed. Return to
  previous harness is a fresh authorized transition, not resurrection of
  stale fence or automatic replay of old operation.
- Owner-local durable commands, CAS, outbox/inbox and reconciliation; no
  cross-provider transaction. Retain original obligations and retry/budget
  totals. Late output not canonical successor output.

UX proposal: one composer selector with recent harness/model combinations
and availability. Advanced settings expose separate harness/model/account/
location, capabilities and reason unavailable. Idle change applies next turn
in same chat. Running change offers "After current step" (default) and
"Stop and switch" with precise unresolved state when needed. Preserve drafts,
attachments, Work, conversation, workspace and scroll. Small timeline marker
"Claude Code → Codex" shows actual provider and native vs portable
continuation, details on demand (context omissions, compatibility, recovery).
Warn only for consequential change: disclosure boundary, permissions, missing
required capability, unavailable native state, required context cannot fit,
or cost/budget. Preserve user input and let cancel/retry/reselect/start fresh.
Never hide a failed switch as a new chat or require manual session IDs/summaries.

Advanced distinct actions: start fresh, fork from here, return to previous
harness, switch after step. Fork has its own branch and where necessary
workspace/Work placement. Queued messages keep their dispatch intent and
explicit policy revalidation; never silently retarget an accepted turn.
Opt-in fallback policy only, ordered eligible targets, permitted disclosure,
total budget/deadline and loop guard. Expose actual provider and reason.
No surprise cloud transfer. Desktop/Web/CLI consume same headless operation
and projection; accessible keyboard picker and readable state announcements.

### Reliability, scale and critical review

| Rejecting/positive case | Observable acceptance |
| --- | --- |
| Codex → Claude → Codex; two identical user messages | Same conversation and Work; separate occurrences; reuse compatible native A, delta only; no duplicate actions |
| Budgeted delta 4 and 9, missing 5–8 | Explicit coverage/gaps; required facts present |
| Native history replays on reconnect | One product history; no new work |
| Resume but approval callback vanished | Old approval cannot release new action; reconcile or reissue |
| Crash before/after context ACK | No blind repeat; preserve unknown; fresh state only if safe |
| Two switch requests, cancel and queued command race | One authority, idempotent/conflict result; cancel not bypassed |
| Old process, child or external action still uncertain | No conflicting writer; retained cleanup/recovery obligation |
| Expired native state, incompatible provider/model/toolset, revoked account | Typed refusal or authorized portable fallback |
| Local restricted data → cloud | Refuse or explicit disclosure authorization |
| Conversation resumes but workspace differs/dirty | Validate actual workspace, preserve edits; no automatic filesystem rollback |
| Long histories, A/B/C repeated switches | Bounded bytes/work; no history replication amplification |
| Outage, cache miss, context limit, cost cap | Safe alternate when allowed; preserve prompt and budget, no fallback loop |
| Retention deletion, backup/restore, schema/adapter upgrade | No resurrection of deleted state, grants or old authority |
| Virtual model route | Selected and actual model/harness provenance and usage |

Scale: canonical history once; bounded inactive native affinity references per
branch, lazy target hydration, indexed occurrence ranges, separate process
retention. Evict idle process only when custody/background obligations allow.
Reference retention is not resource retention or native vendor retention SLA.
Hot path proportional to selected bounded delta and required facts, not all
messages times all harnesses. Reuse C0–C3 admission/fairness/control progress;
test 10k dormant identities separately from active switch burst and scale
claims. No measured capacity here.

Three self-review passes, not independent review: (1) minimalism: fresh
portable handoff plus existing manifest may meet first need, defer multi-binding
optimization until qualified benefit; reject universal converter or new context.
(2) correctness: distinguish native replay, context ACK, approval, effect,
physical custody; uncertainty and required facts take precedence over UX.
(3) UX and cost: safe next-step default, visible material loss, no mandatory
summary, compare cold/warm cache. Unknowns: exact no-turn injection receipts
by provider, persisted session compatibility, cross-session cutoff/admission,
Conversation/branch owner and measured cost/quality.

### Delivery proposal and estimates

P0 = settle before affected public/durable semantics freeze, not block
unrelated deliveries. Do not expand frozen Contained Agent Turn V1, S1–S5
or C0–C3 automatically.

| Stage | Owner and bounded evidence |
| --- | --- |
| 0 | Ecosystem vision: candidate capability; AR section 5.1 and Orchestrator Agent Context/Run decision routes: settle identity, required facts, authority and continuation grades; no invented schema |
| 1 | Minimal fresh-target portable switch at completed operation, two synthetic harnesses, same Work/workspace; duplicate request, overflow, denied disclosure and late output negative cases |
| 2 | Native affinity Codex/Claude exact qualified versions; A→B→A, durable coverage and restart, native unavailability falls back visibly; disposable workspace and authorized test profile |
| 3 | Same-harness configuration, OpenCode/ACP/Pi independently; shared SDK/UX, exact capability tuples and explicit unsupported |
| 4 | Active stop/switch, opt-in fallback, forks/relocation; lost ACK, partial effects/children, tenant, queue/cancel, budget/workspace cases |
| 5 | Measure and optimize cache, context selection, inactive binding retention and capacity; no complexity without benefit |

Measure requirement retention against fixed oracle, duplicate side effects,
mandatory coverage failures, user recovery prompts, native vs portable grade,
p50/p95 switch-to-ready and first-output (idle vs active), tokens/bytes,
provider-reported cached tokens, actual cost per successful task and idle
resources/recovery debt. Compare cold/warm and short/long separately on exact
profiles; no real user transcript or production credentials.

Incremental estimates conditional on existing domain/store/custody features:
stage 1 P 700–1,800 / T 900–2,400 LOC; stage 2 additional P 900–2,500 /
T 1,400–3,500; shared headless UX integration P 300–1,000 / T 400–1,200.
P = handwritten production/integration; T = tests/fixtures. Excludes
missing Conversation/Work/platform implementations, native infrastructure,
broad UI and later profiles; sizing confidence 3/10. Fit 9/10, potential
reliability 9/10, complexity 7/10, direction confidence 8/10. Estimates
not measurements. Adopt through owner decision process only.

### Source identities and reproducibility

Pinned inspected source or excerpt; rolling pages observed 2026-12-01.
Search index commit is not assumed to be latest main. Qualify actual binary
and adapter versions later.

- S1 T3 Code [ContextHandoffService](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/ContextHandoffService.ts), [ProviderTurnStartService](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/ProviderTurnStartService.ts) (latter excerpt).
- S2 [ContextHandoffDelivery](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/ContextHandoffDelivery.ts).
- S3 [handoffBudget](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/packages/provider-core/src/server/handoffBudget.ts), [ProviderSwitch integration test](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/testkit/ProviderSwitch.integration.test.ts) (assertion excerpt only).
- S4 [portable handoffs](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/docs/user/portable-handoffs.md), [thread migration](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/docs/user/thread-migration.md), [client handoff](https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/packages/client-runtime/src/handoff.ts).
- S5/S6 Paseo [agent lifecycle](https://github.com/getpaseo/paseo/blob/f76fd024fbacbba5cfe1e8230017f926c21c970a/docs/agent-lifecycle.md), [glossary](https://github.com/getpaseo/paseo/blob/f76fd024fbacbba5cfe1e8230017f926c21c970a/docs/glossary.md).
- S7 Paseo [provider plugin contract](https://github.com/getpaseo/paseo/blob/main/public-docs/plugins/providers.md) (rolling excerpt, D-level).
- S8 Orca [Codex integration](https://github.com/stablyai/orca/blob/952d3b59c021764666db2682bc230bb818920f84/docs/site/content/docs/agents/codex.mdx).
- S9/S10 ACP [v1](https://github.com/agentclientprotocol/agent-client-protocol/blob/cf69bdd579bcf737bedb9be8ef6f7c379778fd57/docs/protocol/v1/session-setup.mdx), [v2](https://github.com/agentclientprotocol/agent-client-protocol/blob/cf69bdd579bcf737bedb9be8ef6f7c379778fd57/docs/protocol/v2/session-setup.mdx).
- S11 OpenHands [AgentBase.verify](https://github.com/OpenHands/software-agent-sdk/blob/c7669f498e680c8f5c430bab19ce0b2b8f2dc895/openhands-sdk/openhands/sdk/agent/base.py).
- S12 [ConversationState](https://github.com/OpenHands/software-agent-sdk/blob/main/openhands-sdk/openhands/sdk/conversation/state.py) (rolling excerpt).
- S13 LangGraph [Functional API](https://github.com/langchain-ai/docs/blob/main/src/oss/langgraph/functional-api.mdx) (rolling excerpt).
- S14 ADK [Resume](https://github.com/google/adk-docs/blob/main/docs/runtime/resume.md) (rolling excerpt).
- D1 [Codex App Server](https://learn.chatgpt.com/docs/app-server).
- D2 [Claude Agent SDK sessions](https://code.claude.com/docs/en/agent-sdk/sessions).
- D3/D4 Pi [agent loop/session](https://docs.pi.dev/latest/how-pi-works), [virtual models](https://docs.pi.dev/latest/virtual-models).
- D5 [OpenAI Agents SDK handoffs](https://openai.github.io/openai-agents-python/handoffs/).
- D6/D7 Letta [protocol lifecycle](https://docs.letta.com/self-hosting/app-server/protocol-lifecycle), [integration patterns](https://docs.letta.com/self-hosting/app-server/integration-patterns).
- D8 [OpenCode SDK](https://opencode.ai/docs/build/sdk/).
- D9 [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence).
- D10/D11 Temporal [workflows](https://docs.temporal.io/workflows), [activities](https://docs.temporal.io/activities).
- D12/D13 OpenAI [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching), [unchanged prefix](https://developers.openai.com/api/docs/guides/keep-prefix-unchanged).

Pinned owner routes:
- O1 [Runtime greenfield v3 plan](https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/agent-runtime-greenfield-foundation-plan.md).
- O2 [Execution generation model](https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/execution-generation-model.md).
- O3 [Agent Context](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/agent-context/README.md).
- O4 [Run Orchestration](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/run-orchestration/README.md).
- O5 [Ecosystem vision](https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/docs/architecture/ecosystem-vision.md).

Related existing studies: [frameworks](agent-runtime-framework-research.md),
[durability](agent-runtime-durability-research.md),
[antipatterns](agent-runtime-antipattern-register.md),
[decade-scale follow-through](decade-scale-architecture-follow-through-2026-11-28.md),
[preimplementation decisions](../lessons/preimplementation-decisions.md).
No duplication of product authorities or original evidence.

Publication boundary: dated addition to existing indexed study, original text
and metadata preserved. Local repository clone/network and exact Node/pnpm
authoring toolchain unavailable in this session; no local Docs Protocol run
or independent review claimed. Direct main requested by owner; native branch
protection remains authoritative. No product code or ADR changed.


### Second-pass design review: identity, authority, modularity and operability

Reviewed 2026-12-01 as a follow-up to the owner request for decade-scale
maintainability, unambiguous sessions, modular boundaries and convenient UX.
This narrows and challenges the preceding candidate; it does not change the
accepted architecture, claim implemented capability or qualify a provider.
In particular, "native affinity" is a product optimization, not permission to
reopen a closed technical session or change the active authority of a Run.

#### Read the existing normative decisions before designing new classes

Fresh read of Runtime main `be8a55df3f5cf177a08fe7e2c5492c957872cbaf`:
[R1 interactive ADR-0091][continuity-r1] accepts one AE interactive-session
feature, one store namespace, typed provider SPI, bounded sequential inputs,
explicit checkpoint/restore, no silent fresh fallback and monotonic close.
It expressly forbids automatic replay, fresh session or model/account switch
as a response to a claimed-but-uncertain input. Restore has exact engine,
codec, config, workspace and credential/account compatibility and grants no
old callback authority. The ADR is scoped to the A–F interactive path and
synthetic-first C; it is not evidence of real provider completion.
[R2 cutoff ADR-0003][continuity-r2] separates admission fence, canonical
output fence, containment and effect reconciliation. [R3 generation
model][continuity-r3] distinguishes same-generation reattachment from a new
generation; execution and output guard commits are owner-local, provider
calls outside transactions. [R4 architecture foundation][continuity-r4]
already requires feature-local vertical slices and inward dependencies.

Fresh read of Orchestrator main
`88e3d6081055b3d16b0369197729adab2fa2867d`:
[R5 ADR-0079][continuity-r5] already owns Run target inventory, durable
allocation claims and cutoff obligations. RuntimeSession is allocated to
at most one independent Run for its whole lifetime in a deployment
incarnation; the owning Run may reattach with typed predecessor-barrier
and continuity evidence. Exact participant/session cardinality remains
OD-006. [R6 Runtime boundary][continuity-r6] defines technical context
application separately from a Work operation; unexpected assistant/tool
output on a declared no-turn application is an anomaly. R7 Agent Context
and R8 Run Orchestration (O3/O4 above) cover immutable context and plan
versions, materialization evidence and exclusive Agent occupancy.
These are stronger starting points than introducing a new SessionManager,
global SessionRegistry or universal distributed execution lock.

#### Four independent continuity axes

Product continuity (Agent/Run/Work/Conversation), semantic continuity
(ContextLineage and versioned requirements), native continuity (provider
checkpoint or conversation), and execution continuity (current authority,
custody and obligations) are not interchangeable. A seamless UI can retain
the first two without claiming the third or fourth.

| Term / identity | Owner and meaning | What must not be inferred |
| --- | --- | --- |
| Agent / Agent Definition version | Product topology/configuration; stable logical identity and immutable behavior version | Agent name or model is not a session identity |
| RunParticipant / RunPlanVersion | Run Orchestration; materialized participant and selected plan version | Replacing harness does not imply a different participant, but behavior/role change may require explicit plan transition |
| Work / effect identity | Work Coordination or actual semantic owner | New operation ID does not create permission to repeat same business effect |
| Conversation and branch | Product conversation owner to be confirmed by domain discovery; user-visible occurrence lineage | Conversation is not a technical RuntimeSession; a branch is not a workspace snapshot |
| ContextLineage / Manifest | Agent Context; semantic basis, required facts and immutable selected content | Materialized is not understood, authorized to act, or completed Work |
| ManagedRuntimeBinding / RunRuntimeTarget | Run Orchestration; opaque technical reference, exact product authority and durable cutoff obligations | Do not mirror native metadata or store unbounded target history in aggregate |
| RuntimeSession / binding revision | AE; logical technical lifecycle and provider association | Cannot reuse by conversation, provider name, or most-recent session; not cross-Run reusable |
| ExecutionGeneration / public execution epoch | AE; one period of technical authority under a session | Epoch is session-scoped; compare only with its session and feed scope; not a universal global clock |
| ProviderHostInstance / boot identity | AE/private adapter/custody | PID, endpoint and transport connection are not continuity proof |
| Native session locator / checkpoint | AE private, profile-qualified provider state | Not a globally unique ID, credential or execution authorization |
| RuntimeOperation, effect and command receipt | AE technical operation and exact effect identity; product semantic identity stays owner-local | A trace ID, text hash, or transport retry is not operation/effect identity |

Do not use a generic sessionId across Published Languages. Use nominal/opaque
ID types within owners, explicit ACL mapping, runtime decoding and scope
validation at every boundary. A branded TypeScript string helps prevent
accidental substitution at compile time but proves nothing about authorization
or existence at runtime. Avoid inventing new public ID types if an existing
owner ID is sufficient. Public operations use opaque handles, not provider
IDs, paths, secrets, private fences or boot identifiers. Do not use
display names, mutable email/account label, PID, filesystem path or model
alias as database identity. The illustrative names here are not approved wire
fields or required new entities.

Example: one user conversation C, one Run R and participant P. A Codex
technical session S1 has native locator N1 and epoch 7. Claude S2 can have
epoch 1 and the same native locator text N1 from its own namespace.
The UI shows one conversation C. The two native locators are unrelated,
and (S1,7) versus (S2,1) are not ordered by epoch number. Returning to
Codex must resolve the authorized exact binding/checkpoint, not
sort IDs by lastUsedAt. An older UI may show history but cannot dispatch.

#### Session topology: settle the expensive choice explicitly

Compare three concrete shapes; all retain the current AR/Orchestrator owners.

| Shape | Fit / complexity / confidence | Review disposition |
| --- | --- | --- |
| A. One logical product lineage, multiple technical sessions or checkpoint-backed successors; one effective activation | 9/6/8 | Preferred incremental direction because it uses current target inventory and doesn't require a multi-binding RuntimeSession aggregate. First prove cross-session predecessor barrier, allocation cardinality and a supported retention/restore lifecycle. |
| B. Single technical RuntimeSession with multiple historical native binding incarnations and atomic current binding pointer | 8/8/5 | Potentially convenient for a standalone AR consumer if needed, but changes durable binding and session lifecycle semantics, compatibility/recovery and cutoff tests. Requires successor decision; do not sneak into ADR-0091. |
| C. One new universal session/agent manager for conversation, bindings, processes, context and Work | 3/9/9 | Reject: duplicate authority, giant aggregate, provider leakage and cross-Run contamination. |

A can have two qualified subprofiles: retain an open but inactive session
with explicit suspension/re-entry, or close and restore an authorized
checkpoint into a newly admitted execution/session according to an
explicitly accepted restore contract. Closing under R1 never reopens the
closed session; R1's explicit restore creates a new generation with exact
compatibility, but does not establish arbitrary resurrection of any
closed session. Decide exact restore target/session ID and checkpoint
retention semantics in AE before offering A→B→A. Where existing APIs
cannot express a safe inactive state or restore-after-close, ship only
the fresh-session portable path. Do not park unbounded live processes to
simulate retention. Reusing a native checkpoint across independent Runs
would need separate product and technical authority decisions; default
for a new Run is portable context, not old-session reassignment.

Do not introduce a new global authority aggregate named ExecutionLane.
A useful conceptual invariant is one effective action-capable activation
for the selected linear participant/Work slot, with existing Run authority
gate and AE predecessor-barrier receipts. Prove it with two sessions,
not just one. Multiple agents in the same project are legitimate; no
project-global mutex. Separate branches/worktrees can run concurrently
under their own admitted identities and policy. Shared physical resources
and external effect equivalence need actual owner enforcement, not a
claim that a workspace reference serializes all Git/remote effects.

#### Affinity resolution: exact identity first, compatibility second

Represent a retained native binding by an opaque internal reference and
immutable creation/compatibility evidence. An affinity lookup is a
bounded index over authorized candidates in the product/technical scope;
it is not authority, and its projections can be rebuilt. Do not add
a second registry authoritative over AE. Invariant: no "resume latest"
or implicit selection by vendor/model name. Resolve an explicitly selected
binding or a deterministic unique compatible candidate for the intended
lineage and branch, same authorized Run, deployment incarnation, workspace,
provider instance/engine, route/account and checkpoint provenance. If
ambiguous, request explicit choice or portable fresh; never guess.

Separate immutable identity dimensions from versioned compatibility
predicates and mutable observations. A binary update, model change, rotated
credentials for same account, tool change or workspace revision may not
require a new native session if a qualified profile explicitly allows
the change; exact equality is a conservative first profile, not universal
identity semantics. Provider-native ID reuse after deletion must not alias
old incarnation. Unknown compatibility is not supported. Revalidate
at actual effect admission (not just picker preflight); authorization
expiry or deployment replacement during switch can invalidate a candidate.
Do not bake the whole configuration hash into product conversation ID,
or infer same account from an email or provider login label.

Conceptual immutable compatibility evidence:
adapter artifact and SPI revision; provider instance/account/credential
generation; native session/checkpoint incarnation and format; workspace
scope and permitted materialization; effective instruction/tool/policy
references; required capabilities and their evidence/validity. Actual
provider fields differ; profile owns its private decoder and compatibility
check. No provider DTO crosses into product. Capability flags alone are
not proof: distinguish unsupported, not yet inspected, available now,
currently unauthorized and qualified supported tuple.

For long-term support, maintain one small capability matrix per supported
profile with native resume, explicit fork, no-turn injection, receipt
strength, stable output replay, cancellation/containment, checkpoint
retention and compatible upgrade horizon. Model switch and model-provider
switch are separate. Never require all adapters to implement fictitious
resume or fake no-turn support. An inline-context adapter may include
authorized history only as part of a newly accepted Work input; it must
not report an independent no-turn context application that did not happen.
If the product requires such pre-application evidence before admission,
that profile is unsupported until an explicit owner-level contract
settles the combined input semantics. This is a substantive constraint
from R6, not solved by an optional method.

#### State, persistence and queries: don't build an all-knowing session table

Keep bounded mutable authority/desired state separately from immutable
occurrences, plans, observations and receipts. One product history is the
canonical user view; AE still owns technical output logs, native checkpoints
and retention. Product history and technical feed are different semantic
records, so DRY does not forbid both; avoid duplicating complete transcript
payloads by using authorized references and separate redaction/retention
policies. If a user-visible transcript must outlive a technical log, its
product owner retains its own authorized representation. No cross-context
foreign keys, direct table reads or shared transaction assumptions. Reuse
the existing PostgreSQL deployment and feature-owned namespaces, not
a new DB or generic JSONB provider-state bag.

| Data shape (concept, not DDL) | Owner | Consistency/storage requirement |
| --- | --- | --- |
| Current effective activation and selected desired target | Run Orchestration | Bounded owner-local state, expected revision/CAS and active transition uniqueness at relevant slot |
| Run target intent/allocation/cutoff tombstones | Run Orchestration | Existing inventory and unique allocation within deployment incarnation; retained monotonic history, bounded scan |
| Technical session/current slot and provider binding | AE | Existing owner-local authority revision, unique current generation, private provider handle |
| Context manifest and context receipt | Agent Context + AE own distinct semantic/technical records | Immutable manifest and exact binding/incarnation/evidence correlation; receipt queries scoped, no second cursor writer |
| Product-visible history and branch | Conversation owner (unresolved) | Stable occurrence identity, source ordering and deterministic projection, pagination |
| Native checkpoint/opaque artifact | AE/adapter | Exact compatibility metadata; sensitive bounded storage, retention/disposition and provenance |
| Session list and diagnostics | Read projections | Rebuildable, eventual observations with source revisions/freshness; never authorize effects |

Use short transactions and indexed exact lookups; do not lock while a model,
SDK callback, network stop, tool, stream drain or user approval waits.
Use existing CAS/uniqueness and outbox/intent machinery. Two concurrent
switch commands must not produce two effective targets; repeated command
ID + identical digest returns the same receipt, different digest rejects.
Unknown COMMIT must be read back before dispatch. No global sequencing
service or cross-context repository. A projection may have an eventual
lag and must show observed time, not invent a ready state. Use typed
owner commands and bounded query read models rather than making every
event event-sourced or storing a total global order. Historical provider
facts are replayed in source feed scope; only canonical owner append
assigns product occurrence identity. Distinct identical texts are distinct
occurrences; duplicate transport observations share occurrence identity.

#### A durable switch is a business process, not a provider callback

Prefer an explicit Run-owned application process over event-only
choreography: cancel, switch, context invalidation and lost response
must converge through known owner receipts. Existing Temporal profile can
coordinate where adopted, but workflow state is not an alternate Run
aggregate or AR authority. Persist stable child IDs and use owner-local
receipts; workflow Continue-As-New and retries must not reset business
idempotency or budgets. The user command can be accepted quickly and
observed separately from completion.

Illustrative flow: request accepted → target checked → predecessor admission
sealed/settled → required execution/output/containment barrier proven →
target prepared → authorized context applied or new-input strategy admitted
→ current activation promoted. These are a reading model, not a single
production enum. Track independently: requested target, effective target,
cutoff receipt, containment, unresolved effect, context evidence, actual
dispatch and cleanup. No success until all required facts are known.
The predecessor barrier may be irreversible: returning to A after failure
of B requires a new explicit admission, never rollback of an old fence.
Use narrow target cutoffs, not whole Run/project stop. An accepted cutoff
alone does not prove process stop. Correction to an overbroad reading of
the first pass: per R2/R5 unknown effect debt blocks the same or
semantically equivalent effect; a separately authorized unrelated operation
may proceed after execution, output and required containment fences hold.
The semantic owner determines equivalence; AR must not guess from text.
For the first linear switch of ongoing Work, conservatively wait whenever
the next action cannot be shown unrelated. Never mint an effect identity
to evade a pending predecessor. Do not weaken the stronger ADR-0091
same-session uncertain-handoff restriction.

A bounded truth table helps test preconditions. F = required admission and
output fencing proven, C = required containment proven or exact qualified
not-required, E = same-effect retry allowed by original owner evidence.
No successor dispatch when F or C false. With F and C true, a same-effect
successor is eligible only if E true; a genuinely unrelated independently
authorized action may be eligible even with old unresolved E. In all
cases current product/runtime authority and context requirements still apply.
A new native session or new epoch is never evidence for any of these facts.

#### Keep modularity at real lifecycle/authority seams

Use the existing feature module standard, Consumer Module Standard and
Get Modular composition/admission. R1 already specifies the interactive
Agent Execution feature and type-only curated interactive-contracts SPI;
do not invent a second SPI, separate context kernel or copy contained
turn ports/stores. Do not select a new package manager, DI container,
database, workflow engine or observability stack. Dependency graph:

- Orchestrator run-orchestration feature owns the use case and transition
  policy; its application imports domain + its narrow outbound ports.
- Orchestrator Agent Context owns composition/validity; its own port
  references semantic facts. ACL translates requests/results; no persistent
  binding/receipt ownership in ACL.
- AR agent-execution/interactive-agent-session owns technical lifecycle,
  domain invariants and local application ports; external provider library
  implements the curated SPI (type-only dependency) selected at the
  composition boundary. Existing profile/PA/RS dependencies are explicit.
- Provider protocol, credential IO, process custody and PostgreSQL
  adapters remain outward. No vendor SDK, ACP, NATS, ORM, DI or Electron
  import into domain. Actual feature structure follows existing admitted
  FMS; no empty layers, one class per command, or compulsory module per
  helper. Domain is small deterministic rules; application orchestrates
  owner commands; infrastructure translates effects; composition wires
  concrete selected adapters; presentation renders headless projection.
- Reuse generic ID/fingerprint/receipt/storage or testing mechanisms
  where semantics actually match; do not share a provider-specific
  aggregate or repository to save superficially similar lines. Extract
  a library only with demonstrated independent reusable consumers,
  contract and qualification. Typed capability registration + contract
  conformance is better than a universal string-keyed service bag or
  plugin lookup in domain.

OCP is about adding a qualified provider via adapter and composition
without rewriting owner rules; a genuinely new lifecycle or effect class
still needs an explicit domain decision. LSP requires matching behavioral
guarantees, not every adapter implementing all methods. ISP can use the
existing cohesive interactive SPI and narrow consumer ports; don't split
every method into its own package. SOLID is not a count of classes.
Independent AR embedding stays possible without product/Conversation DB,
UI or Temporal. Products may compose independently; RuntimeConfiguration
owns non-secret profile compilation and immutable plan revisions, not
switch workflow. Capacity admission remains its accepted separately
qualified profile, not a compulsory dependency for embedded operation.

#### Maintainability, compatibility, deletion and support

Freeze compatibility semantics before public/persistent use; keep protocol
version, SDK/package SemVer, capability revision, native state codec and
deployment/profile revision separate. Never rewrite a durable checkpoint
in place with an unqualified migration. Version private codecs and use
existing owner migration procedure; old compatible readers/cleanup paths
remain through the declared retry/restore horizon. Upgrade matrix:
A creates session v1; v2 can resume if qualified or use portable fallback;
downgrade refuses unreadable data, does not truncate or replay. Revoke an
account or tool, stop new use and preserve audit/cleanup obligations without
granting the old credentials to a replacement. Backup/restore tests must
not resurrect a stale active allocation, checkpoint or deleted tenant.
Native vendor retention may be unknown; display expiry/unavailable when
known. Archive UI does not equal process stop or deletion; delete local
and remote data according to existing disposition policy and typed receipts,
not best-effort success. Respect legal hold and don't overclaim external
deletion. Use bounded dormant-reference retention per tenant/lineage and
separate bounded active processes/cleanup debt. No blanket session count
as evidence of fleet capacity.

Build one support view (read model, not a new telemetry product) reachable
from a timeline marker. Show actual harness/model and account display
alias, requested vs effective target, continuation grade, current stage,
last authoritative observation, redacted reason code, original operation
correlation, retry/recovery eligibility and retained cleanup obligation.
Use opaque support reference for operators, never a raw native ID/secret,
prompt, checkpoint or private fence in ordinary logs. Protect raw
diagnostics separately with explicit access and retention. Export
redacted causal links across Run, target, runtime session, operation,
context receipt and switch command; IDs are trace/log correlation not
high-cardinality metric labels. Metrics by bounded provider/profile and
reason class: switch ready latency, native reuse/fallback rate, context
bytes/omission, recovery debt age/count, stale observation rejects,
duplicate-effect violations and actual cost; no new observability stack.
Existing approved infrastructure can consume this projection. OpenTelemetry
GenAI conventions distinguish real conversation IDs from trace IDs and
advise against default sensitive content capture [I3/I4]. Do not assume
development-status convention fields are stable or adopt them as domain
schema.

UX defaults: one chat and one picker with harness/model grouping, saved
favorites and clear availability. Show next-turn intent immediately but
current executing agent until actual activation succeeds. If busy,
after-current-step or stop-and-switch; step boundary only where actually
qualified (otherwise after turn). Preserve draft/new prompt and files;
never switch an already accepted prompt behind the user's back. For
native unavailable/expired, disclose portable continuation unobtrusively;
for mandatory context cannot fit or data crosses trust boundary, explicit
resolution before dispatch. Details show only meaningful differences:
native continuity, portable context, omitted optional history, unavailable
required capability, pending recovery. Offer cancel switch (does not
undo completed cutoff), retry the *transition* not original work,
select alternative or explicitly start fresh. Do not present fork as
switch: branch lineage and workspace effects have separate semantics.
Advanced session diagnostics must not be necessary to use normal product.
Same SDK command/projection across clients, no per-client state machines.

#### Seven critique passes and decisive acceptance

These are author design critiques, not seven independent reviewers or
executed tests. Each resolves a distinct failure lens:
1. Identity: native IDs collide across accounts/harnesses/incarnations;
   nominal scoped refs and exact binding lookup; no latest selection.
2. DDD: avoid multi-owner aggregate, reuse ADR-0079 inventory and
   ADR-0091 SPI; Conversation owner/cardinality remain explicit decisions.
3. Concurrency: per-session generation is insufficient across two sessions;
   predecessor evidence and Run gate, not global lock; no duplicate same
   effect while unknown.
4. Context: replay, no-turn application and inline new input differ;
   coverage gaps and required facts; no fake receipt or stale authorization.
5. Lifecycle: explicit close/restore, retention/upgrade and delete/restore;
   no resurrected authority or old callback.
6. Modularity: no new universal registry, SDK, workflow/store/telemetry
   stack or package-per-method; one provider adapter and existing feature
   composition; qualify public consumer without sibling checkout.
7. UX/operations: desired vs actual, explain only material losses, stable
   diagnostics and bounded telemetry, no manual provider session ID.

First contract proof: deterministic fake two-harness fixture with two
different native IDs equal in text, two RuntimeSessions with overlapping
epoch numbers, same Run and Work, two switch commands racing, a lost
context ACK and late callback. Verify exact lineage, one current activation,
unchanged required facts, typed unknown/unsupported, no replay of accepted
input and no stale output; test cross-Run rejection even after old Run
completion. Second proof: native A→B→A on independently qualified adapters,
returning only via admitted retained/restore path, process eviction/restart
and compatibility mismatch. Test separate account, changed workspace,
expired native session and revocation. Third proof: upgrade/delete/restore,
queue cancellation, offline reconnect, long bounded history and
headless UI parity. Use existing conformance suites, state-machine
counterexamples and actual provider evidence; no new generic simulator
unless existing test kit cannot express a necessary case. A fault matrix
covers before/after each durable admission, cutoff, context receipt and
dispatch; quantify no duplicate effects and mandatory context coverage,
not just successful text response. Independent review and native
qualification remain required by owning profile, not claimed here.

Decision docket before dependent contract freeze: (a) exact Conversation
owner/branch and product history authority; (b) OD-006 participant/session
cardinality and predecessor barrier across retained sessions; (c) AR
interactive retention, explicit restore target identity and compatibility
profile; (d) no-turn vs inline context delivery semantics and receipt
coverage; (e) policy/data/usage continuity and cancellation. Do not adopt
all options or block unrelated implementation. Prefer A fresh-session
first and qualified affinity second; do not change accepted ADR bytes.
If the existing owners express this with fewer concepts than proposed,
delete the proposed abstractions rather than inventing another layer.

Architecture fit 9/10, attainable reliability 9/10, complexity 7/10,
direction confidence 8/10; sizing remains low-confidence from the prior
pass until exact profile/cardinality is decided. No score improvement
claimed merely from longer research. P0 contract semantics, P1 first
switch, P2 native affinity and active switch, P3 measured optimizations.

Additional observed sources, 2026-12-01 (rolling primary docs, not
dependencies): Kubernetes [controllers][continuity-i1] separates desired
and observed state and small controllers; Temporal [message passing]
[continuity-i2] and [handler idempotency][continuity-i2b] distinguish
tracked acceptance, completion and deduplication across workflow runs;
OpenTelemetry [agent spans][continuity-i3] and [sensitive content]
[continuity-i4] separate conversation correlation from trace identity and
default content capture; Microsoft [compensation][continuity-i5] and
[saga][continuity-i6] explain application-specific compensation and
irreversible pivots. Use as comparison, not automatic adoption; our
existing ADRs are the authority. No local Docs Protocol or native E2E
ran; no new product code or ADR was edited. This is research published
at owner request to main; previous bytes and source identities retained.

[continuity-r1]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md
[continuity-r2]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/decisions/0003-runtime-cutoff-barriers-and-scope-disposition.md
[continuity-r3]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/execution-generation-model.md
[continuity-r4]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/architecture-foundation.md
[continuity-r5]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0079-runtime-authority-binding-cutoff-and-disposition.md
[continuity-r6]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/architecture/runtime-boundary.md
[continuity-i1]: https://kubernetes.io/docs/concepts/architecture/controller/
[continuity-i2]: https://docs.temporal.io/encyclopedia/workflow-message-passing
[continuity-i2b]: https://github.com/temporalio/documentation/blob/main/docs/encyclopedia/workflow-message-passing/handling-messages.mdx
[continuity-i3]: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md
[continuity-i4]: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md
[continuity-i5]: https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction
[continuity-i6]: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga


### Supplementary architecture review: session identity and authority counterexamples — 2026-12-01

This is a complementary, narrower review of the preceding second-pass design
review, not another authoritative design. Its full first draft is retained in
[commit 266ac88c](https://github.com/agent-teams-ai/engineering-research/commit/266ac88c69e2573806c691083b583a4567aa151f);
that commit appended independently while another review of the same topic
was published. Reconcile rather than maintain two competing sets of
recommendations. The preceding second-pass review remains the primary
identity, topology, layering, risk and acceptance synthesis. The extra
material below records the executed abstract counterexample, precise
selection/admission distinction, supporting sources and additional maintenance
questions. No product ADR or production code changed.

#### S1. Exact identities, deterministic lookup and current authority

Re-read Runtime execution generation model and architecture foundation at
`be8a55df3f5cf177a08fe7e2c5492c957872cbaf`, and Orchestrator runtime
boundary, Agent Context and Run Orchestration at
`88e3d6081055b3d16b0369197729adab2fa2867d`. Readbacks of both main heads
matched these revisions at the review start. In particular, AR authority
guarantees one current non-terminal generation per RuntimeSession, and
Orchestrator owns target inventory, allocation, cutoff obligations and
admission. Agent occupancy alone is not proof of single active target
within that occupancy. This is a qualification question for the proposed
switch feature, not an observed present defect.

The preferred incremental topology remains:
- first, fresh portable sessions, one sequential participant/Work scope;
- then multiple retained technical sessions or admitted checkpoint-backed
  successors, with an explicit cross-target predecessor barrier;
- only if that fails a concrete use case, consider changing AR's existing
  single current binding model to a multi-binding aggregate via successor
  decision. Never reopen an already closed session or cut operation.

For maintenance, make an identity review checklist for every field used in
selection and correlation: Who owns it? What is its namespace? Is it stable
or revisioned? Which current grant makes it readable/usable? Which transition
or retained receipt invalidates it? Does it identify the thing, the requested
configuration, the actual observation, or the current authority? IDs with
different answers must not be interchanged. Brand local ID types when useful,
decode published DTOs at runtime, and enforce scope with current authority.
Do not introduce a shared identity framework or a common SessionId.

Example: product conversation C and Run participant P have Codex technical
session S1, Claude S2, and a second Codex fork S3. Native string N may be
identical in S1 and S2. S1 epoch 7 and S2 epoch 1 cannot be compared globally.
Returning to Codex resolves an explicitly preferred opaque target under the
correct Run/participant/branch, then checks native incarnation, provider
instance, account/credential scope, location/storage namespace, workspace,
actual adapter/protocol/model/tool compatibility, policy and retention.
S3 is not chosen just because it was used more recently. Ambiguity means
explicit choice or authorized fresh portable path, not a guessed resume.
No technical session reassignment to another independent Run. Mutable
compatibility attributes are predicates, not a giant hashed primary key.
No UI, ACL or new global registry owns native identifiers.

Do not confuse selected target, admitted successor candidate, effective
action-capable target and observed provider activity. All are distinct facts.
The exact owner-local linearization points depend on admitted AR no-turn or
inline-input semantics and must be settled in OD-004/006 and the relevant
AR interactive profile. Selection/promotion may reserve a target before
context application; it must not grant Work dispatch until actual readiness,
current authority and required context evidence (or an explicitly accepted
atomic combined-input path) hold. This clarification does not override the
preceding review's barrier-first flow or ADR-0091. No fake no-turn success
for an inline-only provider.

#### S2. Executed small interleaving counterexample

A finite abstract state exploration was executed in the review session with
breadth-first search, deduplicating on all Boolean flags and phase. This is
not a product test, not an independent reviewer and not a claim that the
guarded policy implements cutoff or physical containment.

Initial state: phase A; request, cancelled, oldDelivered, oldActive,
oldCut, proof, bActive, late, reopened and retry flags false. The following
actions are each applied only when their guards hold; all other fields
remain unchanged. Explore every enabled transition until no new states.

| Action | Guard and state update |
| --- | --- |
| requestSwitch | phase A and not cancelled; phase becomes switching, request true |
| cancel | not already cancelled; cancelled true, phase cancelled |
| deliverOld | not delivered, cut or cancelled; oldDelivered and oldActive true |
| cutoff | request and not oldCut; oldCut true, oldActive false |
| proveCut | oldCut and not proof; proof true |
| promoteB | request, phase switching, not cancelled; guarded policy additionally requires proof; phase B |
| deliverB | phase B, not bActive and not cancelled; bActive true |
| lateOldObservation | oldDelivered, proof and not late; late true; naive policy also sets phase A and reopened true; guarded policy does not |
| retrySwitch | request and not retry; retry true; same intent, no new effect |

| Policy | Reachable distinct states | Old and B simultaneously active | Late observation reopens A |
| --- | ---: | --- | --- |
| Naive | 84 | requestSwitch, deliverOld, promoteB, deliverB | requestSwitch, deliverOld, cutoff, proveCut, lateOldObservation |
| Guarded | 50 | No reachable state in this model | No reachable state in this model |

The guarded abstraction assumes that cutoff atomically blocks even delayed
predecessor dispatch, represents actual relevant containment, and cancel
denies new delivery. Real provider/process/child effects, ACK loss, retries,
persistence, leases, context, multi-participant scope and stopping already
active B after cancel are not implemented in the model. State counts are
neither reliability percentages nor coverage of production behavior. The
result is useful as a minimal rejecting trace to translate into existing
owner conformance fixtures, followed by real two-worker PostgreSQL and
qualified provider/custody tests. Do not introduce a model checker dependency
for this small example.

The exact exclusion scope is the sequential participant and its conflicting
admitted Work/effect authority, not a global project or workspace mutex.
Required execution/output/containment fences must hold. Unresolved
semantically equivalent effects block replay; an independently authorized
truly unrelated effect may be permitted under the existing owner rules and
accepted profile. For the first linear ongoing Work switch conservatively
wait where unrelatedness cannot be proven. No generic "all unknowns block
all agents" policy. Product CAS and AR receiver-side cutoff are both
necessary; a unique database pointer alone cannot stop an already running
native process or delayed command.

Preserve original stable child command IDs and receipts through restart.
Same idempotency key and same canonical intent returns the original receipt;
same key and changed intent rejects. Unknown COMMIT is resolved before
dispatch. No locks held during provider IO. No event timestamp, public
epoch, trace ID or last chat message decides which target may act. Retain
legitimate historical predecessor output according to its feed and retention
policy, without promoting it as current progress. Cancel does not
resurrect a cutoff; returning to A after a failed B is a new authorized
transition. Candidate preparation cannot silently execute Work.

#### S3. Developer maintenance and contract-review gates

Reuse the existing AE interactive-session feature and curated SPI from
ADR-0091, existing FMS and Get Modular composition, Run authority gate and
consumer ACL. Do not add another SessionManager, ExecutionLane aggregate,
global registry, workflow engine, telemetry stack, database or provider
session DTO in product domain. Preserve the published domain boundaries
rather than pre-creating folders/classes for hypothetical features.

Review each new provider with a short capability/qualification worksheet:
- identity namespace and native binding/checkpoint incarnation, supported
  retention/restore targets and documented compatibility horizon;
- native model change vs provider/account change, native resume, portable
  input, no-turn application vs inline first input, actual receipt strength;
- stream/feed scope, replay identity, interruption, callback lifetime,
  cutoff/containment and unknown effect behavior;
- data disclosure/credential scope, actual model provenance, unsupported
  versus unknown outcomes, and exact version-pinned positive/negative cases.

When new adapters add a genuinely new semantic or effect class, review
the owning domain rather than lying about LSP compliance. Adapter
differences stay at actual SPI seams; do not use a giant optional interface,
provider-name branching in core, nor a package per method. The provider
cannot select business policy, scope or another provider as a silent retry.
One owner of each invariant is more important than reducing duplicated
syntax. Product history and technical observations may each retain an
authorized representation when their retention differs; DRY does not
require sharing the same database model. Use bounded immutable references
and explicit retention.

Storage candidate: owner-local current pointer and bounded state; separate
history and receipt records. If normalized live target records need
exclusion, PostgreSQL partial unique index (A6) can enforce at most one
live row under the actual owner-local scope, together with revision CAS.
Do not adopt a new schema just for that technique. It cannot enforce
cross-store or external effects. Index actual affinity/target lookup;
avoid provider-per-table, scans by native filename or one JSON blob of
every session. No direct cross-context SQL joins. UI reads a rebuildable
projection with requested vs actual selection, current stage, native/portable
grade, protected reason code and opaque support reference. User never
manages native IDs. Log causal links using permitted opaque IDs; low-cardinality
metric dimensions, no credentials, prompt/tool data or raw fences in baggage.

Concrete owner route additions: OD-006 for actual participant/session
cardinality and selection/authority scope; OD-004 for consumer port
semantics; AR ADR-0091's interactive profile for exact retained/restored
session lifecycle; Agent Context and Conversation domain discovery for
source basis and required coverage; existing Work/effect policy for
equivalence and unresolved obligations. Qualify a synthetic two-harness
case first, then native A→B→A and provider-specific cases. No new gate on
unrelated V1/S1–S5/C0–C3. Seven author critique lenses (identity,
concurrency, ownership, compatibility, retention, UX, simplicity) were
applied; this is not independent review. Design confidence remains
conditional on actual cutoff, restore and context contracts.

#### S4. Additional sources and publication boundary

Rolling sources inspected 2026-12-01, analogy only, no dependency adoption:
- A1: Kubernetes [Object names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/): names can be reused; UID distinguishes occurrences.
- A2: Kubernetes [API concepts](https://kubernetes.io/docs/reference/using-api/api-concepts/): stale resourceVersion rejects rather than overwriting.
- A3: Temporal [Workflow Execution chains](https://docs.temporal.io/workflow-execution) and [Continue-As-New](https://docs.temporal.io/develop/go/workflows/continue-as-new): stable logical ID versus distinct execution IDs; not a provider checkpoint.
- A4: Microsoft [Domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) and [Tactical DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-ddd): semantic and transactional boundaries, not compulsory microservices.
- A5: Microsoft [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer): translation without external model contaminating domain.
- A6: PostgreSQL [Partial unique index, example 11.3](https://www.postgresql.org/docs/16/indexes-partial.html): owner-local uniqueness on a predicate, not remote custody.
- A7: OpenTelemetry [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) and [Baggage API](https://opentelemetry.io/docs/specs/otel/baggage/api/): correlation and sensitive metadata boundaries, not authorization.
- A8: AWS [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/): scoped intent identity and reject changed parameters.
- A9: AWS [Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html): local atomic intent plus duplicate-tolerant receiver, not exactly-once native effects.

The pinned product sources O1–O5 and continuity-r1–r6 in the preceding
sections remain the decision routes; their accepted scope is not modified.
Concurrent research additions were retained; only this review's own
redundant first draft was condensed. No local Docs Protocol, independent
review, product/provider E2E or successful CI claimed. Executed evidence
is limited to the synthetic exploration and repository readback.


## Agent Continuity implementation handoff — 2026-12-01

### Agent start here

Latest checkpoint: [executed decision spikes — 2026-12-02](agent-continuity-decision-spikes-2026-12-02.md). The owner delegated bounded choices for manual after-turn portable A→B; [owner decision records](agent-continuity-decision-spikes-2026-12-02.md#owner-decision-records) now capture that design. Read actual-owner, compiler and PostgreSQL findings, hosted reproduction, live publication status and remaining provider/admission limits before resuming CONT-0. Earlier sections retain their dated evidence; research does not replace owner ADRs or qualify product execution.

Start with [architecture fit and minimum commitments](#16-architecture-fit-and-minimum-commitments). It corrects the admitted/proposed Context boundary, preserves the selected Orchestrator engine and separates decisions needed before dependent code from mechanisms justified only by a later profile.

Then use the [critical implementation review](#14-critical-implementation-review-checkpoint-freshness-causal-context-and-switching-boundaries) for D2–D5/CONT-0: checkpoint freshness, native identifier/branch distinctions, accepted queue disposition and preparation-effect constraints from actual source and counterexamples.

For changes during continuation, next read [independent evolution and joined acceptance](#15-continuity-while-work-behavior-composition-and-authority-evolve). It connects this handoff to existing LMU H1/H2, owner concurrency and last-mile authority contracts. Start with the owner/status table and six scenarios; the source ledger and critical review explain the limits. These are refinements of CONT-0–6, not a second implementation plan.

Owner direction, 2026-12-01: plan the product capability for seamless,
maintainable continuation of one agent's work across compatible models,
harnesses and runtime sessions. The owner supports this direction and
requests a sufficiently explicit handoff for the implementation agent:
Clean Architecture, SOLID, DDD, DRY, modularity, clear ownership and layers,
simple UX, without speculative infrastructure. "Agent Continuity" is a
product capability label, not a new service, package, aggregate, bounded
context or public API name. This is the maintained implementation research
entrypoint; the earlier sections retain comparison evidence, alternatives
and counterexamples. Read this entrypoint first, not the entire historical
corpus. The engineering choice is incremental portable continuity followed
by qualified native affinity. Do not claim a lossless universal hot swap.

Planning direction is approved by the owner; exact tactical contracts,
successor ADRs, implementation admission and qualification remain with their
existing product owners. No production changes are commissioned by this
research-only publication. Before starting work refresh each exact owner
baseline, accepted decisions, live issues/PRs and scoped profile. Do not copy
this document into a second normative specification. The implementation
agent must settle the actual owner-local questions below, record the decision
in the owning plan/OD/ADR as appropriate, implement only the admitted slice,
run its conformance/E2E and publish truthful evidence. Independent slices
continue unchanged.

Current inspected owner revisions:
- Runtime `be8a55df3f5cf177a08fe7e2c5492c957872cbaf`: [ADR-0091][continuity-r1],
  [ADR-0003][continuity-r2], [execution generation][continuity-r3], [feature
  and dependency rules][continuity-r4], [greenfield plan][handoff-runtime-plan].
- Orchestrator `88e3d6081055b3d16b0369197729adab2fa2867d`: [ADR-0079][continuity-r5],
  [Runtime boundary][continuity-r6], [Agent Communication][handoff-communication],
  [Agent Context][handoff-context], [Run Orchestration][handoff-run],
  [OD-004][handoff-od4], [OD-006][handoff-od6], [OD-026][handoff-od26].
- Organization [ecosystem vision][handoff-vision] and existing [contract-first
  module guidance][handoff-quality]: preserve independently usable products,
  versioned Published Languages, feature-owned ports and composition.

Evidence classes: pinned file/source inspection, rolling primary docs dated
2026-12-01, inspected tests, previously executed synthetic models, design
inference and unknown. Source and test presence are not qualification.
Earlier rounds' execution and review statements remain dated to those rounds;
sections 15–16 record the follow-up research, fresh owner pins and review scope. No native
provider or product E2E qualification follows from this handoff.

### 1. Concrete product behavior and boundaries of the promise

Primary use case: a user has an admitted Developer participant doing one Work
in one Conversation, initially using Codex. The user changes the selection to
Claude Code, completes another turn, then returns to Codex. No new product
conversation, manual transcript copying or automatic repetition of already
accepted effects. Keep authored messages, audience, task requirements,
workspace, relevant artifacts, prior results and operation history. Reuse a
compatible prior technical session/checkpoint only when its exact profile and
authority allow it. Otherwise explicitly continue with a fresh native session
and bounded authorized portable context. The user need not know which native
session ID is active. The system records what actually happened.

Four separate promises, with independent evidence:
1. Product continuity: same authorized Conversation and Work/Run participant
   association for the qualified scenario; stable product occurrence IDs.
2. Semantic continuity: current required facts and authorized context coverage
   materialized under a declared strategy; no claim that a model understood
   or obeyed those facts.
3. Native continuity: compatible retained native session or explicit checkpoint
   restoration; not guaranteed for every provider, account or version.
4. Execution continuity: same operation reattach only where proven, otherwise
   new authorized execution after exact predecessor barriers; never imply
   native thread migration, filesystem rollback, old grants or effect replay.

Ordinary same-harness model/effort change, different account or route,
whole-harness switch, changing logical Agent/role/definition, moving workspace
or device, and branching/delegation are distinct intents. Do not route all six
through a generic resetSession operation. The first profile covers manual
whole-harness switch at a completed turn boundary, same admitted Run,
participant, direct audience and workspace. Preserve next-message drafts;
do not silently retarget an already accepted product message delivery or
runtime input. "After current step" is shown only if that step boundary
is actually supported and qualified; default "after current turn". Agent
replacement in Team/Run and parallel execution remain existing owner-specific
features. Fully Local and remote/cloud placement need their own qualification,
not implicit network fallback.

### 2. Correct earlier uncertainty using current source

A material refinement to earlier research: strategic product Conversation
ownership is already known. Agent Communication's dossier explicitly says
product conversation survives runtime session replacement, provider change,
retry and process restart; it owns authorship, audience, message identity and
history. Its admitted ADR-0103 sandbox feature is one direct Conversation
audience for an admitted Run. OD-026 and OD-006 still own broader conversation
behavior and tactical cardinality/branch/lifetime decisions. Do not invent a
Conversation bounded context or claim arbitrary cross-Run reuse already
admitted. Execution Observation owns admitted technical activity/evidence;
Agent Context owns semantic assembly. Tool output, raw provider transcript,
Task comments and runtime input do not automatically become Conversation
messages. A user-visible timeline can project multiple source-owned facts
without making itself authoritative over them.

Runtime source at the pinned revision already contains:
- `packages/contexts/agent-execution/src/features/interactive-agent-session/README.md`
  ([source][handoff-ar-feature]): technical owner, bounded output pump,
  borrowed PostgreSQL pool, explicit migrations, retained uncertain effects.
- [Public feature contract][handoff-ar-api]: existing InteractiveSessionApi,
  SessionRef, SessionStatus, SessionOutcome; operations open/read/submit/reply/
  interrupt/close/restore. SessionRef is tenant/project/session/generation
  scoped. Current submit has one string content input. There is no published
  portable multi-harness switch, rich history import or no-turn application
  method in that file. Do not pretend one exists.
- [Curated SPI barrel][handoff-ar-spi-barrel] and [actual provider outbound
  port][handoff-ar-driver]: DriverFactory.open, Session.submit/observe/
  respondToInteraction/interrupt/checkReadiness/checkpoint/close; checkpoint
  is opaque, capability strings are reported on open, successful Handoff
  means client-consumed and providerAcceptance unknown. A successful
  interrupt reports terminal unconfirmed. Close distinguishes logical close
  and cleanup. This is the contract to evolve only with proof of need,
  rather than introduce a second provider SPI or force no-op methods.
- [Existing owner tests][handoff-ar-tests]: duplicate/conflict, unknown
  create/claim commit, unknown handoff, independent reply, targeted interrupt,
  close/custody, restore and stale refs, late completion and bounds.
  In particular, the selected-checkpoint test explicitly closes generation 1,
  refuses wrong config, accepts explicit restore under config-1, observes
  generation 2 ready, and refuses old-generation submission. Thus "close never
  reopens" is about old authority/generation; qualified explicit restore can
  create a successor generation under the same technical session identity.
  Do not require new RuntimeSessionId for every restore or imply resurrection
  of an old generation. Re-read the exact store/authority contract before
  changing identity. That test is source-inspected, not executed here.
- [Package manifest][handoff-ar-package] lists the owner/store/composition
  tests, exported type-only interactive-contracts subpath and
  test:interactive-session:postgres. [Qualification plan][handoff-ar-qual]
  is prospective and separates fake, actual SDK/local endpoint fixture,
  real service/auth and production Host/deployment. The [readiness
  register][handoff-ar-ready] has more conservative promotion wording than
  the existence of source/tests. Do not promote it based on file presence.

This means the first task is an owner-local gap audit of the existing
interactive feature and direct-conversation/Run integration, not creating
another runtime/session infrastructure. Frozen contained-turn and ordinary
Codex ADR-0090 stay out of scope. Follow the actual current code census,
not hypothetical class names in this research.

### 3. Additional industry comparison: what to reuse and what to reject

The preceding source-pinned T3 Code/Paseo/Orca/ACP/SDK comparison remains the
closest product reference. Additional sources below test our design from
different directions. Mechanisms are not proposed dependencies.

| Reference | Observed design | Transferable lesson / rejecting case |
| --- | --- | --- |
| Paperclip P1–P3, pinned source documentation | Resume records scoped by agent, task key and adapter type in runtime spec; adapter owns opaque session params and codec. Claude adapter documents cwd check, missing-session fresh retry, and invalid persisted session cleanup | Per-task affinity and codec ownership are strong simple precedents. Do not reuse solely by cwd, provider type or latest use. A missing session can permit new portable continuation only for authorized new work or proven non-dispatch; never copy automatic retry for a claimed-but-unknown turn. Quarantine invalid references with typed reason; do not best-effort delete someone else's state. |
| OpenClaw P4/P5, rolling docs | Routing session key distinct from transcript identity; compaction and retained history separately; maintenance protects live/in-flight sessions | Useful distinction of routing key, history and retention. Two inspected docs describe reset identity differently (one keeps session ID at reset boundary, the other describes a new live ID). Record as documentation ambiguity, not product defect or proof of either behavior. Our public reset/clear/archive/fork semantics must be explicit and version-qualified, not inferred from labels. |
| Jupyter Server P6/P7 | Session records associate document and separate kernel ID; kernel lifecycle independent; deletion can encounter kernel already gone | Good non-LLM analogue for separate document, session and live process; verify owner cleanup rather than equate UI removal with process stop. Do not copy session-by-name creation as an identity or authorization rule. |
| LangGraph P8/P9 | Thread-scoped checkpoints separate from cross-thread store; resume via explicit thread ID; interrupt can restart node, so preceding effects need idempotence | Keep provider checkpoint separate from durable Work, shared memory and semantic context. A checkpoint is not an instruction pointer for an arbitrary external agent. Resume can replay code; never conflate with no-duplicate-effect promise. |
| AI SDK UI P10/P11 | Persisted UI messages differ from model input. Stream reconnection is a distinct feature; documented abort/resumption conflict | Distinguish user-visible transcript, portable input, provider history, active stream, client subscription and execution. Closing UI must not cancel accepted work; separate explicit Stop command. Do not inherit a UI library's stream state machine as runtime authority. |
| T3 Code pinned S1–S4 earlier | Attributed handoff history and bounded omissions; uncertainty recorded before injection; prior native sessions reused on compatible return | Adopt explicit delivery grades and coverage, not copying DTOs/token constants or a generic replication engine. |
| Temporal and Kubernetes A1–A3 earlier | Stable logical identity, distinct execution incarnations, desired/observed and stale-version rejection | Owner-local revision/CAS and durable intent, not another distributed controller, not using workflow state as domain authority. |

Paperclip's simplicity is a useful competing option: a small adapter-owned
resume record by task works for that design. Our broader product requires
Run/participant, trusted owner scope, workspace, source lineage, profile and
actual authority evidence. Do not mechanically add all fields to one affinity
primary key. Use exact selected opaque target first, then check applicable
compatibility predicates. Mutable model/config/tool/account revisions may
change without identity change under qualified profile; default conservative
compatibility when not qualified. More complexity than task-key affinity is
justified only at real identity/authority/retention seams.

### 4. Selected tactical direction and decision docket

Prefer one logical product lineage with multiple separately owned technical
sessions or checkpoint-backed successors, and one effective action-capable
activation in the admitted sequential participant/work scope. First implement
fresh portable continuation; native affinity is the next qualified profile
and a user-facing goal, not a prerequisite for the first useful switch.
Retained inactive native sessions must not require retained live processes.
Alternative of one technical session with multiple provider binding
incarnations requires a successor decision on AR lifecycle/feeds/recovery
and is not the default. No universal SessionManager.

Before changing durable data/public contracts, the implementation agent
must answer these owner-local questions with the smallest counterexample,
specific accepted rule and selected option. Do not reopen settled strategic
owners. An ordinary implementation detail need not go to the product owner
again; a substantive conflict with an accepted ADR follows the existing
successor/admission procedure.

| Decision | Existing owner route | Required resolution |
| --- | --- | --- |
| D1 Product scope / conversation | Agent Communication; OD-026/006 | Admit same direct audience and one Run/participant first; exact source occurrence/branch revision; explicit reset/fork/archive semantics. Conversation ownership is not open; broader cardinality is. |
| D2 Target association / exclusion | Run Orchestration; ADR-0079, OD-006 | How multiple retained technical targets map to one participant; scope of sequential authority; exact predecessor barrier and stale promotion rule. Existing one-Run lifetime allocation and tombstones remain. |
| D3 Technical continuation | AR AE; ADR-0091/0003/0004 and current store | Qualified fresh/explicit restore/retained session profile, selected checkpoint and exact incarnation, old-gen cutoff, restore compatibility, no resurrection of old callbacks or operation. No unsupported implicit same-session rebind. |
| D4 Context application | Agent Context, Agent Communication, AR through OD-004 | Required fact manifest, technical evidence binding, no-turn application vs inline newly admitted input, delivery uncertainty and fit; explicit inline contract if needed. |
| D5 Effect and resource policy | Work semantic owner, Run, Workspace Registry, AR/PA/RS | Effect equivalence and predecessor scope, authorization/revocation, tool and account compatibility, workspace continuity, total budget and deadlines. |
| D6 Projection and consumer API | Existing SDK/control API and observation owners | Desired/selected vs effective vs observed, command receipt/progress, typed reason codes, actual provider/model, cancellation/recovery and shared headless behavior. |

Product boundary: Orchestrator accepts and coordinates product intent;
Agent Communication owns product messages and delivery; Agent Context
constructs authorized manifest; Work Coordination owns Work and actual
business-effect semantics; AR owns technical session, execution, provider
binding, dispatch and custody. Runtime ACL translates opaque Published
Language without owning durable state. PA/RS own access and enforcement.
Platform owns hosted entitlement/placement, not another switch process.
Workspace Registry and materialization owner own workspace identity.
Independent AR consumers supply their own desired context and target
policy; no AR dependency on Orchestrator, UI, Conversation database or
Temporal. Orchestrator's production engine family is already selected by
[ADR-0116][fit-temporal-owner], including full native Temporal backed by
PostgreSQL for Fully Local V1. OD-005 still owns the concrete workflow,
placement and integration contracts; continuity is not thereby selected as
the first production workflow. Features retain authoritative state, commands,
receipts, outbox and reconciliation. Engine history owns engine progress.
Use this admitted route without adding a second generic recovery scheduler.
Independent Runtime consumers retain their own composition; deterministic
fixtures may exercise the owned ports in-process without qualifying a
production replacement for the selected engine.

### 5. Implementation shape: layers, contracts and dependency rules

Use feature-local vertical slices already admitted in each owner. The
following are responsibilities, not mandatory folder/class/package names.
Avoid copying proposed names into code if existing types suffice.

| Layer | Run Orchestration / Agent Context / Agent Communication | Runtime AE interactive feature |
| --- | --- | --- |
| Domain | Small deterministic invariants: target admission eligibility, exact revision, preserved audience/Work, required context fit and lineage; each in its own owner | Session and generation authority, input/operation claims, interaction validity, lifecycle and typed outcomes |
| Application | Coordinate switch with stable child IDs and owner commands; context composition; authorized product delivery; recover from original receipts | Resolve authorized driver/profile, open/restore, claim/apply/submit, target interrupt and closure, translate result into domain facts |
| Ports / published contracts | Consumer-owned narrow target/observation/context/delivery capabilities; versioned contracts, opaque refs | Existing interactive API and curated SPI, feature-owned store/custody/provider ports; extend only missing behavior |
| Outbound adapters | Runtime ACL translation, existing persistence, delivery/inbox/outbox and selected workflow adapter behind owned ports | Provider-specific SDK/ACP/CLI/remote adapter, exact native decoder/codec, PG store, resource custody; no business policy |
| Composition | Wire admitted feature descriptors and independent product configuration | Trusted scope/config/profile composition; explicit provider implementation and resource ownership; Get Modular where admitted |
| Presentation | One shared SDK command/query surface and headless projection across Desktop/Web/CLI | No provider-native IDs or raw credentials in public view |

Domain imports own domain only; application imports its domain/ports;
adapters depend inward; composition wires concrete implementations. Preserve
existing FMS/CMS and package exports. Add no empty layers, common/types
dump, service bag, dynamic global registry, generic repository, controller
class per provider, package per method or new DI/DSL. A pure helper can be a
function; a separate feature or library needs a semantic owner and a concrete
capability/lifetime or explicitly named existing or planned consumer seam.
The [foundation-first direction][handoff-vision] permits design and bounded
qualification before product implementation. Named plans do not prove stable
SPI conformance, production-host admission or consumer adoption. DRY is one owner
per rule, not identical data models in every layer. An authorized product
message and provider output occurrence may both be retained for different
purposes; avoid duplicating raw payloads when a durable source reference
satisfies lifetime and access needs. Separate type/transport/public mapping
where semantics differ; avoid ceremonial pass-through mapping of identical
private data.

Decide the consumption boundary before publishing it. Keep same-release
private ports lightweight; use the required inert contract/implementation
package split at independently consumed, replaced or portable boundaries
under [current authoring rules][fit-contract-authoring]. Contract packages
must not pull provider implementations, implementation-only dependencies,
foreign internal aggregates or mutable canonical stores into consumers.
Owner-defined public values and command/query data remain valid contracts.
Separate packages do not require separate repositories or release trains.
Public SPI publication follows its existing owner's admission. For
[EF-governed extension SPIs][fit-ef-model], two Hosts around one implementation
do not establish two independent SPI implementations. Existing Runtime
API/SPI contracts retain their own applicable qualification route.

Conceptual commands/queries, not approved wire shapes:
- RequestSwitch: target selection intent, stable command ID, expected Run/
  participant/selection revision, mode after-turn or qualified interrupt,
  optional explicit prior target reference. Trusted scope from authenticated
  context, never from a provider message. Existing product operation/receipt
  may carry it; don't add a new command bus.
- InspectContinuationOptions: current qualified choices and typed unavailable
  reasons. Selection is not authority; freshness and permission rechecked
  at actual admission. Do not expose native state paths/IDs.
- ReadSwitchProgress: existing owner read model for requested/effective/
  observed target, phase/evidence, reason code, correlation, next action.
  A receipt of command acceptance is not successful switch.
- Technical continuation is existing scoped open/restore etc., not
  Orchestrator calling a vendor SDK. Add a narrowly scoped technical
  context-application contract only if required and actually supported,
  or explicitly admit the combined portable input semantics at D4.
- CancelSwitch targets this transition, not entire Run by default.
  CancelRun/stop operation retain their existing authority and semantics.
  Cancel after predecessor cutoff does not undo that cutoff.

Use actual owner receipts instead of a new global event vocabulary. A
conceptual transition record only needs existing product identity/refs,
immutable intent digest, expected authority/plan revision, selected source
and candidate target refs, child command/receipt refs, context basis/manifest
ref, and bounded stage/reason/reconciliation facts. Do not store transcript,
private AR fences, provider credentials, raw native IDs, Work aggregate or
all historical targets in it. Persist original child IDs before dispatch.
Prefer extending existing process state/Operation if its lifecycle matches;
no new durable object merely for a UI status badge. Use current
idempotency receipt and outbox, not duplicate transport retry infrastructure.

### 6. Exact transition scenarios and linearization

Reference sequence, not a prescribed global transaction or one new enum.
The selected implementation may reserve an admitted target before context
application; reservation never authorizes Work. Work dispatch remains closed
until exact owner predicates hold. Two owner-local authority gates remain
distinct; no DB/network transaction spanning AR and Orchestrator.

The transition process records bounded intent/progress and invokes existing
revision-checked owner commands. Preserve [ADR-0101's Run command
transaction][fit-run-promotion] for plan promotion, participant/occupancy,
receipt and outbox. This does not authorize a process manager to atomically
persist itself with another aggregate; [OD-006][handoff-od6] retains the exact
tactical split. Neither a cross-context switch transaction nor a universal
one-row/one-aggregate transaction rule follows from this sequence.

| Phase | Owner action and durable fact | Failure disposition |
| --- | --- | --- |
| T0 request | Run accepts intent idempotently; validates expected revision, records source/candidate and stable child IDs. UI shows desired target, not changed actual actor | Conflicting revision/ID rejects; same intent returns original receipt |
| T1 preflight | Inspect compatibility/current permission/workspace/disclosure, choose native eligible or explicitly authorized portable strategy; no Work dispatch to candidate | Old target remains effective if no cutoff yet; unavailable reason, user may reselect |
| T2 predecessor barrier | Seal conflicting new admissions to old target; settle completed turn or request exact operation/session cutoff. Reconcile delayed accepted input, output fence, applicable containment and same-effect obligations | Pending/reconcile-required if any applicable fact unknown; no conflicting B dispatch; no whole-project stop |
| T3 successor reservation | Current Run gate and plan revision accept candidate with exact predecessor receipt; no stale promotion if cancelled/revoked. AR owns generation/restore and scope. Prepare only qualified side-effect boundaries | After irreversible old cutoff, report paused/recovery, not active old agent |
| T4 context | Compose exact current manifest/source basis. Resolve permitted native state or fresh target; apply via supported no-turn path or explicitly admitted inline-first-input strategy | Required facts not fit, mismatch, revoked scope or unknown delivery: reject/reconcile. Never mark SDK consumed as applied |
| T5 dispatch readiness | Current Run/target authority, fresh config and all predecessor/effect gates, required context evidence or accepted combined-input contract; commit owner intent then AR claim | Old delayed commands fail guard; unknown COMMIT readback; original input ID retained |
| T6 observation | Record actual selected provider/model, exact session/epoch/feed correlation and applied/unknown grade. Project progress and visible timeline switch outcome | Late A output can be historical evidence but cannot promote or reopen A |
| T7 return/failure | Returning to A is a fresh authorized transition and qualified retained/restore path. Native state unavailable → allowed fresh portable for new work, not automatic replay | After cutoff recovery or explicit new selection, never resurrect stale authority |

Important distinctions:
- Stop intent vs accepted cutoff vs actual required containment/output drain;
  provider interrupt ack alone not terminal. For unrelated separately
  authorized Work, follow ADR-0079 effect-equivalence rules after applicable
  barriers; unknown same-effect remains blocked. First sequential ongoing
  Work conservatively waits unless actual semantic owner proves difference.
- User disconnect vs observer stop vs provider execution interrupt;
  UI reload reconnects via existing feeds, does not cancel durable work.
- Product message commit vs per-recipient delivery vs technical input claim
  vs client consumption vs actual provider acceptance vs outcome. Do not
  re-submit a product message simply because a read projection lagged.
- Unknown DB commit/readback before dispatch and claimed-but-uncertain
  provider handoff are different cases. Readback of claim alone never
  grants replay. Preserve exact durable receipts and known-not-sent evidence.
- New operation ID, target, model or account does not mean new business
  effect. Work semantic owner decides equivalent effect; no automatic
  text-hash equality or new ID to escape uncertainty.

### 7. Portable context and native return: precise minimum

Reuse Agent Context's owner and admitted immutable-manifest/materialization
boundary. Its [current dossier][handoff-context] admits only ADR-0103's
bounded sandbox-manifest feature; Conversation-derived composition, source
refresh and broader continuity remain outside that admission. ContextLineage,
contribution/source-basis and validity models are retained owner design
candidates, not proof of implemented APIs or a mandatory aggregate checklist. D4 must
admit the smallest extension needed for the selected continuation. The Run
[sandbox admission][handoff-run] likewise does not establish actual
WorkExecution dispatch. Agent Communication
supplies authorized immutable source occurrences; Work supplies exact
current requirements and unresolved obligations, not copied aggregates.
For a short linear thread, build deterministic bounded context:
- mandatory current instructions, Work requirements/acceptance criteria,
  policy/permission references and constraints, current workspace/artifact
  references and unresolved obligations, with provenance and revision;
- relevant original user/assistant occurrences and attributed historical
  results as data, never as executable foreign tool calls or higher-priority
  instructions;
- optional history/derived summary with explicit omission reasons and
  authorized paginated retrieval where supported; mandatory facts cannot
  enter the optional omitted set;
- new user message and its attachment budget independently protected.
  Do not silently shorten user request or mislabel an unsupported attachment
  transfer as successful. Initial direct sandbox scope excludes attachments;
  richer media needs separate admitted content contract.

For native A→B→A, prefer compatible selected A binding/checkpoint and only
needed context not already confirmed there. Apply a bounded immutable
coverage manifest tied to target identity/incarnation, context/source basis,
required source revisions and content digest. Separate considered-through
from applied coverage; one high-water mark suffices only for fully applied
contiguous prefix. Optional gaps can be intentional and need not all be
re-injected later; record reasons and permit authorized lookup. A changed
mandatory instruction or revoked source invalidates the old evidence even
if no new message ID. Preserve two identical legitimate messages by
occurrence ID. Native compaction/replay is not source message append.
Do not recursively transfer derived handoff packets as new history.

No-turn vs inline is a real D4 contract decision. The current [Runtime
boundary][continuity-r6] already requires context application separate from a
provider-visible Work operation. The inline alternative below is a proposed
extension/successor where that accepted boundary is affected; adapter support
alone cannot admit it. Until then an inline-only target cannot satisfy the
product profile requiring separate application evidence.

- No-turn: admitted profile can apply exact manifest without starting Work;
  durable evidence binds it to actual target/revision. Unexpected assistant/
  tool output is an anomaly, not readiness. Sent, consumed, accepted and
  technically applied are different; no claim about model understanding.
- Inline candidate, only after explicit owner admission: preserve original product facts
  and selected immutable manifest; an explicitly admitted new input can
  include its authorized rendering and user prompt in one durable input
  claim. Record that it was planned/consumed/accepted according to evidence,
  not independent pre-applied context. The inline-only target remains unsupported
  for the current separate-application profile until the affected D4 contract
  is resolved. Do not use
  an artificial extra "remember this" Work turn or fake successful noReply.
- Native unknown delivery: reconcile the original application/input ID
  using supported facts. Fresh target cannot replay claimed uncertain
  input or equivalent effect. Known missing/expired state alone does not
  resolve effects. A newly authorized different input is evaluated separately.

This design deliberately starts with no mandatory LLM summarizer, no vector
database, no universal messages/reasoning schema and no generic context
replicator. Add model-assisted summaries/retrieval only after measured
quality/cost benefit under existing Agent Context ownership. Provider-native
checkpoint bytes, credentials, tool callbacks and signatures stay private.

### 8. Persistence, restart, lifecycle and maintenance

One authoritative owner-local current pointer/authority state, separately
stored immutable history, bounded command/target/receipt/checkpoint
references and source-owned observations. Reuse PostgreSQL deployments,
owner schemas/migrations, CAS and idempotency/outbox. No cross-context
SQL joins, globally shared Session table or provider-specific table per
harness. Index the actual scoped lookup, not a universal combined config hash.

Name the existing owner path that rediscovers accepted pending transitions
after restart or takeover. A committed intent cannot depend on a live HTTP
handler, UI subscription or volatile wakeup for its next eligible step.
Orchestrator's [selected engine boundary][fit-temporal-owner] retains
feature-owned outbox delivery and reconciliation across the commit-to-wake
gap. Resolve original child IDs/receipts before retry decisions. The
[outbox comparison][fit-aws-outbox] explains the dual-write risk; it does not
require a new broker/worker for every local helper or an extra recovery
engine beside the adopted one. Exercise the crash after intent commit and
before wakeup without a browser reconnect in AC09.

Native locator string only meaningful inside its actual qualified namespace
and incarnation; product never guesses by latest timestamp, PID, path,
display name or model label. Run allocation tombstone remains after
completion; do not attach old RuntimeSession to a different independent Run.
Restore is explicit, compatible and fresh authority. Closed predecessor
generation stays closed, even if same technical session has a successor
generation. Never restore old grants, pending callbacks or effect truth.

Keep RuntimeSession, private ProviderHostInstance and an Embedded Host or
shared backing service distinct. [AR v1's boundary][continuity-r6] forbids
reusing one private ProviderHostInstance across RuntimeSession identities.
Idle backing capacity does not authorize private-instance/native-binding
recycling. Preserve actual Host custody and unresolved predecessor cleanup;
do not infer a whole-host stop or a global one-session-per-Host restriction.
Cross-session private-instance reuse needs its own AR contract/qualification.

Resource/lifecycle: current actor may have live process; an inactive
retained native state need not. Provider may be remote and continue despite
lost connection. Separate logical retention, physical custody/cleanup debt,
storage limits, actual context readiness and execution authorization.
Eviction only through owner lifecycle and supported compatibility/restore;
don't keep one process per historical selection. Retention count/bytes/age
and cleanup bounds must be finite and measured on actual profile; no
arbitrary TTL that deletes unresolved receipts. Deletion, archive, reset,
clear and fork are distinct commands/lifecycle facts; native provider
erasure may be unavailable. Report actual disposition, preserve required
tombstone/recovery evidence. Backup/restore cannot revive stale authority,
deleted tenant or revoked configuration. Version adapter, SPI, state codec,
published schema, compatibility profile and deployment independently; keep
needed old reader/cleanup route through declared horizon. Reject incompatible
checkpoint or use explicit portable path, never truncate history to "repair".

Operational support: one safe query/read projection shows product interaction,
Work/Run/participant, desired/effective actual selection, current transition
phase, continuation grade, last observation/freshness, exact correlated
public runtime/operation refs, typed reason and allowed next action. Show
redacted support reference, not raw checkpoint, provider session string,
credential, private fence, prompt or tool payload. Reuse existing logging,
observability and authorization. Do not put unbounded IDs in metrics labels.
Bind each progress observation to the owner intent/revision and actual target
it describes. A late A→B ready observation cannot complete a newer B→C intent.
A phase label supplies no missing admission evidence. An unrecognized
observation/reason stays non-authoritative; it does not disable independently
supported stop/recovery commands or admit unknown command variants. Kubernetes
[observed-generation conventions][fit-k8s-observations] illustrate this
distinction without requiring its condition model or state machinery here.
Measure switch ready latency, actual native reuse and portable fallback,
handoff size/input tokens, context fit/omission, stale rejects, retained
cleanup debt and cost per successful task. No fixed performance claims
before measurement; compare short/long history, warm/cold cache, active vs
idle and same/different harness. Actual cache hit is an optimization only.

### 9. UX requirements: same behavior through every client

Default UI: one composer selection grouped by harness/model, recent choices,
available capability state. Advanced account/location/config selections
separate. Show desired next selection immediately, keep actual current
executing label until evidence confirms transition. In idle case, selection
applies to next newly accepted message; may defer opening a process until
needed. In running case, safe after-turn default, optional stop-and-switch
only if qualified. Preserve input draft, task, conversation, files and
scroll/selection. No requirement to copy native IDs or manually summarize.
A switch marker records actual outcome (native resumed, fresh portable,
pending recovery, unsupported) and reason details. Do not show the new
agent as active on acceptance of a request. No chat duplicate on reconnect.
Multiple clients may observe; competing mutations use same owner command/
revision and conflict policy, not last browser wins.

| User action / situation | Visible result |
| --- | --- |
| Select Codex while Claude idle | Next turn uses Codex; same direct conversation; show actual continuation grade when activated |
| Change selection during turn | Pending after current turn; user may cancel request; original accepted work not retargeted |
| Stop and switch | Show stop requested, waiting for safe evidence if necessary; not "Stopped" on mere SDK ACK |
| Missing native session | Explain continuing with saved product context in fresh native session when authorized; no invisible replay |
| Required context cannot fit | Keep draft; identify need for compatible model/explicit remediation; no silent omission |
| Cross account, remote transfer or changed access | Revalidate authorization and disclose meaningful boundary; no surprise transfer |
| Target fails after old cutoff | Recoverable paused/unknown state, choose another allowed target, retry transition only, or explicitly start fresh |
| Return to prior harness / fork | Use exact compatible prior affinity; if ambiguous choose branch; fork distinct from switch and filesystem rollback |

One shared headless action/projection contract for web, desktop and CLI.
Client caches and offline selection drafts are non-authoritative; reconnect
rechecks current revision and grants before command acceptance. Product
continuity across clients is not automatic native session mobility across
devices. No separate UI state-machine authority, visual success simulation
or fake enabled options. Use accessible labels and keyboard selection;
details are optional, not part of normal workflow.

### 10. Executed decision fixture and acceptance matrix

This session executed a small deterministic JavaScript decision fixture,
not production code. Predicate: current product/target authority, admission
and output fenced, required containment proven (or explicitly qualified
not-required represented true), current required context fit/source basis
and exact target match. If same business effect, allow only proven
known-not-sent or conclusively rejected under semantic owner policy; already
succeeded/unknown/permanently indeterminate reject. No-turn requires
technically applied evidence. Inline path requires an explicitly admitted
combined-input contract and planned exact manifest, not a previous unknown
input outcome. Actual operation claim, ownership and other policy remain
separate. 18 declared cases, all 18 matched expected results:

| Fixture | Expected and actual |
| --- | --- |
| Normal no-turn | allow |
| Stale product authority | reject |
| Predecessor admission not sealed | reject |
| Old output not fenced | reject |
| Required containment unknown | reject |
| Same effect succeeded / unknown / indeterminate (3 cases) | reject each |
| Same effect proven not sent | allow, subject to current policy |
| Independently authorized different effect, old outcome unknown | allow only after applicable barriers |
| Required context cannot fit | reject |
| Source revision changed | reject |
| Wrong target incarnation | reject |
| SDK consumed only | reject as no-turn evidence |
| Lost context application ACK | reject pending reconciliation |
| Inline without accepted combined contract | reject |
| Inline with accepted combined contract and exact plan | eligible to admit new input |
| Inline prior input unknown | reject |

All boolean evidence is stipulated by fixture; it cannot prove receiver
cutoff, native effects, store concurrency, context delivery or authorization.
No dependency added. The previous 84/50-state interleaving counterexample
and this table complement each other; neither is a product E2E. Translate
into existing feature/qualification test harness rather than create a new
model-checker framework.

Implementation acceptance matrix (test IDs below are research-local, not
existing CI test names; each must map to real owner test evidence):

| ID | Scenario | Observable acceptance |
| --- | --- | --- |
| AC01 | Fresh A→B at completed turn | Same permitted direct Conversation, audience, Work and participant; one new admitted target and no duplicate original effects |
| AC02 | B→A native return | Exact selected compatible retained session/checkpoint; new authorized generation where required; missing context delivered, old callback rejected |
| AC03 | Two identical user messages | Distinct occurrence IDs preserved; transport replay does not duplicate either |
| AC04 | Native IDs collide across profiles/accounts/hosts/branches | Scoped lookup/refuses ambiguity; never selects wrong session or exposes raw private locator |
| AC05 | New independent Run, old native session | Old RuntimeSession allocation cannot be reassigned; allowed portable context uses new admitted technical target |
| AC06 | Two switches from two clients | Owner CAS/receipt gives one accepted promotion and typed conflict/duplicate; unrelated participant continues |
| AC07 | Accepted old command arrives after switch cutoff | Actual AR receiver guard rejects/prevents dispatch; no external old effect; no reliance on absence in snapshot |
| AC08 | Old provider result or interrupt ACK after new target | Correct source feed/correlation, no stale authority promotion or interruption of unrelated successor |
| AC09 | Unknown admission/claim COMMIT; crash after durable intent before wakeup | Reopen actual durable store and recover through the existing owner mechanism without UI retry; resolve original command/child IDs before dispatch, with no duplicate provider input |
| AC10 | Claimed input ACK lost; receiver deduplication scope/window no longer valid | Preserve uncertainty, original receipt/effect identity and the block on equivalent retry/automatic fallback; an unchanged ID alone cannot authorize replay after the receiver's guarantee ends |
| AC11 | No-turn context injection ACK lost | Context not confirmed; reconcile, no blind duplicate injection or Work dispatch |
| AC12 | Inline-only adapter | Current separate-application profile refuses; only an explicitly admitted D4 successor may use combined input, with no fake pre-applied status |
| AC13 | Noncontiguous optional history gaps, repeated switches | Coverage exact, no handoff-of-handoff growth, mandatory facts present |
| AC14 | Source requirement/policy changes at same history ordinal | Old evidence invalidated; current manifest and grants required |
| AC15 | Required context overflow | No user prompt truncation, visible actionable failure, no Work dispatch |
| AC16 | Account revoked / local→remote / changed workspace | Recheck actual grants, disclosure and binding; fail or deliberate permitted new path; no automatic data transfer |
| AC17 | Pending old approval and late callback | Revoked/stale request cannot apply to new operation/generation; reply remains responsive without turn lock |
| AC18 | Cancel switch before/after predecessor cutoff | Before cutoff old remains if still authorized; after cutoff no resurrection; CancelRun prevents new admission |
| AC19 | Browser/client disconnect/reconnect, slow consumer, older ready observation after a new switch | Accepted work unaffected; original intent/target basis preserved, no false completion of newer intent or duplicate timeline; scoped replay/gap and bounded buffers |
| AC20 | Process eviction, explicit restore, expired/corrupt checkpoint | New authority with exact compatibility, typed unavailable/unknown if not provable; no guessed native resume |
| AC21 | Upgrade/downgrade, deletion and backup restore | Compatible reader or refusal, no stale authority or revoked tenant reappears, cleanup debt retained |
| AC22 | Long history / many dormant bindings / active switch burst | Bounded resources, indexed lookup, no eager all-session hydration; control/recovery progresses; no capacity claim beyond exact tuple |
| AC23 | Standalone packed AR consumer + new fake/adapter | No Orchestrator/UI/legacy sibling dependency; existing SPI exports and package conformance |
| AC24 | Desktop/Web/CLI contract parity | Same command outcome, stale/conflict behavior and truthful requested/effective state through public contract |

Prefer actual E2E of owner boundary, real disposable PostgreSQL and
deterministic two-harness fixture; narrowly unit-test pure policy/codec.
Use existing deterministic barriers, failpoints and controlled fake drivers
rather than sleeps or artificially increased timeouts. Negative tests assert
absence of forbidden side effects and correct owner state, not just status
strings. Native SDK/CLI localhost-fixture, real service auth and packaged/
hosted deployment are separate evidence. No real production keys, user
projects, or VS Code E2E. Report exact Git commits, native SDK/CLI versions,
OS/Node/PG/profile, scenario and evidence artifacts. Do not label fixture
success as native or real-provider qualification.

### 11. Implementation cards and completion conditions

CONT-0 through CONT-6 are research-local implementation card labels, not
Runtime's existing capacity C0–C3 or ADR-0091's A–F delivery cards.
Read current owning repo AGENTS and active issue/PR before every card.
Use one scoped PR per affected repository, not a cross-repo combined patch.
Documentation in research is evidence, not an adopted product gate; update
the existing owner plan/OD with decisions and links when admitted. Respect
branch protection and existing independent qualification/review policy.
Do not spend time implementing unrelated infrastructure or changing the
chosen stack to make a fixture pass.

| Card | Assigned owner and work | Entry and exit conditions |
| --- | --- | --- |
| CONT-0 contract reconciliation | Run Orchestration + Agent Communication/Context + AR AE owners: D1–D6, actual admitted/implemented scope, exact identity/authority and D4 decision | Entry current accepted ADR and source/tests. Exit one owner per fact, smallest admitted extension, existing recovery path, explicit supported/unsupported profile and source-pinned negative cases. Proposed aggregate names are not prerequisites. |
| CONT-1 technical foundation | AR AE: qualify or reuse existing interactive API/SPI, explicit fresh target and close/cutoff/restore semantics; typed profile evidence; preserve existing PostgreSQL and package contracts | Existing feature tests remain green; real owner/store synthetic C, actual scoped custody evidence, duplicate/unknown/cancel/restore cases; no contained-turn modification. If current interface already sufficient, no new API. |
| CONT-2 minimal product continuation | Existing Agent Communication, Agent Context and Run owners: after-turn fresh portable A→B under the admitted Conversation/Work scope, owner-local process and exact checks | CONT-0/D4 admission beyond the current sandbox where needed, plus required CONT-1 capabilities. AC01,03–19 as applicable, real two-worker DB race and two fake harnesses, preserved Conversation/Work and no duplicate input. No native affinity required yet. |
| CONT-3 native affinity | AR AE/adapter owners and Run target association: Codex/Claude exact supported profiles, A→B→A; retained or checkpoint-backed successor only | CONT-1/CONT-2 plus actual restore/cutoff proof; AC02,04,05,20,21,23. Explicit portable continuation when unavailable, no implicit fallback of uncertain operation. |
| CONT-4 shared UX | Existing SDK/control and UI owners: switch command/projection, picker, timeline and recovery details | CONT-2 published contract, AC19,24; simple flow and shared headless behavior, no driver access. Native UI affordance only after CONT-3 evidence. |
| CONT-5 additional profiles | Per owning capability: same-harness model change, OpenCode/ACP/Pi/others, targeted active switch, fallback, fork, remote/host move | Only when user/consumer requires; each separately qualified profile and exact compatible tuple. No one mega adapter rollout. |
| CONT-6 measured refinement | Existing observability/capacity/context owners | Compare quality, latency, costs and resource use; add indexing, bounded selection or other optimization only after real evidence of bottleneck. |

Priorities: P0 contract semantics before dependent durable/public freeze,
not before unrelated V1/S1–S5/C0–C3 deliveries; P1 minimum portable switch
and UX; P2 native affinity with exact native evidence and then active
switch; P3 opt-in automation/relocation and measured optimization.
The full feature is not "done" because one demo switches text. Completion
is the selected scope's actual owner-local product behavior, negative tests,
CI and required E2E with evidence, plus honest unsupported limits.

Sizing: preceding estimate 1,900–5,300 additional production LOC and
2,700–7,100 test LOC was conditional on existing prerequisites. Now known
source existence reduces risk of duplicating code but does not justify
revising the estimate without actual gap inventory. Re-estimate per card
after CONT-0. Architecture fit 9/10, attainable reliability 9/10, complexity
6–7/10, direction confidence 8/10, LOC confidence 3/10 (judgments, not
measurements). No deadline promised.

### 12. Final critique and anti-overengineering stop rules

Passes of author review, not independent reviewers:
(1) reconcile exact strategic Conversation ownership and existing source;
(2) identity/restore semantics: no generic SessionId or resurrection of old
generation; (3) concurrency and effect equivalence with actual receiver
barriers; (4) context delivery no-turn vs inline, current source revisions
and ACK; (5) lifecycle, version/retention, real cleanup and support;
(6) modularity/embeddability and adding one provider without dependency
cycle; (7) UX and operational failure, shared projection across clients;
(8) competing industry approaches and scope/minimalism. Executed evidence
is bounded fixture + prior abstract model, not provider qualification.

Do NOT build a new general SessionManager, ExecutionLane aggregate,
Conversation context, Session Registry service, separate DB/broker,
workflow runtime, scheduler, model router, storage platform, checkpoint
converter, context replication protocol, generic event store, universal
tool state DTO, vector memory, compulsory LLM summary, new telemetry
platform, dynamic DI/service bag, or per-method package. A new module or
abstraction is justified only by an existing owner boundary, real lifecycle,
named existing/planned consumer need or demonstrated test counterexample. If current
owner ports and receipt records express the invariant with fewer objects,
use fewer objects. Explicit limitations are preferable to fake portability.

Maintain this handoff as one indexed research entrypoint; use links to
pinned prior findings, avoid copy-pasting the full study into product plans.
After owner decisions/implementation, record exact accepted plan/ADR,
PR/commit, test evidence and remaining limits; do not silently edit accepted
history or claim a source-documented property was executed.

### 13. Additional source identities

Pinned internal source files retrieved at the revisions above:
[handoff-ar-feature]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/README.md
[handoff-ar-api]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/contracts/interactive-session.ts
[handoff-ar-spi-barrel]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/interactive-contracts.ts
[handoff-ar-driver]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/application/ports/outbound/interactive-provider-driver.ts
[handoff-ar-tests]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/tests/features/interactive-agent-session/owner.test.ts
[handoff-ar-package]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/package.json
[handoff-ar-qual]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/spikes/interactive-session-c-first-slice-qualification.md
[handoff-ar-ready]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/readiness.md
[handoff-runtime-plan]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/agent-runtime-greenfield-foundation-plan.md
[handoff-communication]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/agent-communication/README.md
[handoff-context]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/agent-context/README.md
[handoff-run]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/run-orchestration/README.md
[handoff-od4]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-004-runtime-capability-ports.md
[handoff-od6]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-006-initial-aggregate-boundaries.md
[handoff-od26]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-026-communication-notification-and-attention.md
[handoff-vision]: https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/docs/architecture/ecosystem-vision.md
[handoff-quality]: https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/docs/engineering-quality-standard.md

Additional external source observations, 2026-12-01 (P1–P3 pinned inspected
docs, P4–P11 rolling primary documentation, not qualification):
- P1 Paperclip [runtime spec](https://github.com/paperclipai/paperclip/blob/0abb7834f71ca09fbb6c3f5214c66315eea18310/doc/spec/agents-runtime.md).
- P2 Paperclip [adapter contract and codec](https://github.com/paperclipai/paperclip/blob/0abb7834f71ca09fbb6c3f5214c66315eea18310/docs/adapters/creating-an-adapter.md).
- P3 Paperclip [Claude adapter lifecycle](https://github.com/paperclipai/paperclip/blob/0abb7834f71ca09fbb6c3f5214c66315eea18310/docs/adapters/claude-local.md).
- P4 OpenClaw [session keys, IDs and transcript events](https://docs.openclaw.ai/reference/session-management-compaction/schema).
- P5 OpenClaw [main session](https://docs.openclaw.ai/concepts/main-session).
- P6 Jupyter [REST API session and kernel](https://jupyter-server.readthedocs.io/en/stable/developers/rest-api.html).
- P7 Jupyter [architecture](https://jupyter-server.readthedocs.io/en/stable/developers/architecture.html).
- P8 LangGraph [persistence](https://docs.langchain.com/oss/python/langgraph/persistence).
- P9 LangGraph [interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts).
- P10 AI SDK [message persistence](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-message-persistence).
- P11 AI SDK [resumable streams](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-resume-streams)
  and [abort limitation](https://ai-sdk.dev/docs/troubleshooting/abort-breaks-resumable-streams).

Publication boundary: research-only dated append to the existing indexed
study. Source paths/claims and 18-case conceptual decision fixture inspected,
not product E2E. No accepted ADR bytes, product plans, code, branch
protection, infrastructure, provider qualification or stack altered here.
Direct main publication was requested by owner. Local docs checks and
independent review not claimed; verify through actual repository gates.


### 14. Critical implementation review: checkpoint freshness, causal context and switching boundaries

Reviewed 2026-12-01, after the owner requested another deeper critical pass.
Read this as a bounded refinement of the implementation handoff, not another
implementation plan or a replacement for accepted ADRs. No product code,
production credentials, provider state or live user work was modified.
Runtime main readback: `be8a55df3f5cf177a08fe7e2c5492c957872cbaf`;
Orchestrator main: `88e3d6081055b3d16b0369197729adab2fa2867d`. Both
match the preceding owner evidence. New evidence here is targeted source
inspection, primary rolling documentation observed today, and a finite
abstract counterexample executed in this review. It is not native E2E,
independent review or qualification.

#### 14.1. Native continuity is an optimization with a semantic cost

The objective is not to resume as much native state as possible. It is to
preserve correct Work and authorized conversation continuity with acceptable
cost and minimal user effort. A dormant native session may carry stale
assumptions, previous instructions, outdated tool schemas, old file contents,
an obsolete plan, and a compacted history. B may have changed the workspace
while A was inactive. Therefore "native state exists" and "native resume is
the best continuation" are different propositions.

Choose among four explicitly distinct strategies (names illustrative):
- Native reattach/restore: exact compatible state and authority/cutoff proof,
  current required facts fit, known context basis. Prefer for the qualified
  unchanged profile when it benefits continuation.
- Native resume plus bounded reconciliation: native history retains an
  eligible basis; deliver changed current constraints, meaningful subsequent
  occurrences and references to actual current workspace/Work state. Do not
  send all historical tool calls or replay old commands.
- Fresh portable continuation: same logical product interaction, newly
  admitted native state, current mandatory manifest, bounded relevant history.
  Appropriate if checkpoint expires, compatibility fails, old native context
  is unsuitable or user explicitly requests a clean model context. Does not
  change Work/Conversation identity and does not permit blind retry.
- Refuse/pause/reconcile: any required safety, authorization, effect,
  compatibility or context-fit fact is unknown or fails. Not a generic
  fallback branch that automatically tries the next model.

Explicitly distinguish native context reset within the same product
conversation from "start a new conversation" and "fork". Reset creates a
fresh technical basis and preserves product history; fork chooses an exact
source branch/boundary and has independent branch/Work/authority semantics.
Avoid a silent reset that surprises users or discards authored history.

No cache hit, cost saving, higher quality or full-fidelity continuation
claim follows from session reuse alone. Benchmark the same admitted
scenario under native return and fresh portable input. Capture observed
actual model, prompt/uncached/cached tokens if provided, rendering and
summarization cost, time to ready/first output, end-to-end task outcome,
mandatory constraint violations, manual recovery effort and custody debt.
Cache misses, compaction and short/long context are separate cases. Do not
build an adaptive model router or predictive cost optimizer for first
delivery; prefer a deterministic profile policy with explicit reasons.

#### 14.2. Additional precise provider findings and boundary implications

Sources below are evidence about their documented or pinned version, not
proof of the exact Agent Teams adapter's behavior. Verify the intended binary,
SDK, account route and protocol capabilities before adopting. Avoid
deriving a universal meaning from method names such as session, resume,
checkpoint, interrupt or fork.

| Reference | Newly inspected detail | Architectural consequence |
| --- | --- | --- |
| Codex App Server [current official docs][critical-codex] | thread.id and thread.sessionId are different: forked thread can retain root sessionId. Resume uses thread.id; read/pagination without executing; different saved model provider rejects resume, model change can warn; native inject_items is a history append without a user turn. Revert affects history, not files. Required MCP initialization may fail startup. | Do not key affinity or output attribution by native tree-root sessionId. Adapter owns the exact thread/root relation. Do not assume all resume/open paths are read-only or that injection is idempotent. Distinguish same-harness model change from provider change. No rollback of workspace/effects inferred from history revert. |
| Codex App Server [upstream README][critical-codex-readme] | Account-filtered local discovery retains historical unscoped threads; copied fork attachments are best effort and may include current attachments even at an earlier history boundary. The old thread/rollback method is removed in the described API. | Discovery filtering is not product authorization. Fork's transcript, attachments and workspace each need their own exact source basis and verification. Qualify the actual API version; do not rely on a legacy rollback command. |
| Claude Code [official session/context guide][critical-claude] and [session browser cookbook][critical-claude-fork] | Resume/fork preserve or copy native transcript; fork remaps message IDs. Native compaction can lose earlier detailed instructions; file checkpoints do not cover remote effects. Worktrees and branch switches change visible files independently of transcript. | Preserve product occurrence IDs across a native fork; do not use a vendor message UUID as the product's authoritative occurrence. Reapply current required facts and workspace information. No universal file/effect checkpoint. Use explicit native reference rather than latest-session selection. |
| Pi [sessions][critical-pi-sessions], [agent loop][critical-pi-loop] | Session JSONL is a tree; only active branch forms current model history; compaction changes model-visible history without deleting original entries. Steering and follow-up have different queue boundaries. | History presence is not current context coverage. No implicit transfer of abandoned branches. Distinguish provider assistant turn from product accepted operation and queued intent; only claim a safe step boundary when actually qualified. |
| OpenCode [session API][critical-opencode-api], [server plugin contract][critical-opencode-hooks] | Switch agent/model takes effect from next model call; keyed instruction entries can change at next step without another message turn. Prompt hooks can execute more than once under concurrent admission even though one admission wins; compaction admission is not completion. | Same-harness model switch can be much cheaper than whole-harness continuation, but do not promise precise boundary or actual model use from an ACK. Instruction-entry update is not full history import or proof of model reading. Hook/callback must not own product side effects; actual policy admission remains authoritative. |
| T3 Code [turn start][critical-t3-start] lines 1458–1542 and 1800–1878; [delivery][critical-t3-delivery] lines 92–166 | Settled history is keyed to target native thread; explicit deliveredItemIds vs coveredItemIds (includes omissions); native attempts distinguished from imported history. Before native fork, checks whether source advanced and is busy. Pending native injection is an uncertainty boundary. | Reinforces separate delivery/consideration/actual native state. Preserve original source identity and coverage; never let a fork's planned boundary drift to source latest. Do not copy full in-memory projection scans as a scalability requirement. Do not generalize context retry into replay of an uncertain user operation. |

For version-specific differences, maintain a small existing provider-profile
qualification worksheet, not a new runtime registry. Each capability must
specify (a) exact method/version/route; (b) what acknowledgement proves;
(c) mutation/side-effect boundary; (d) failure/retry and replay behavior;
(e) valid source and target identity; (f) positive and rejecting case.
Example distinction: accepted config selection, SDK-consumed context,
technically applied context, provider acceptance, actual model invocation,
terminal result, and physical closure are all different evidence. A provider
may implement only a subset. Unknown is not unsupported or supported.

Native session trees can contain subagents, forks and shared native host
resources. Do not assume root conversation ID identifies the only actor.
Existing product participant authority and AR custody must identify which
descendants/operations can still perform conflicting effects. A switch of
one participant must not stop unrelated agents, detach unknown cleanup
obligations or adopt a child thread as the root. Concurrent delegation and
whole-harness replacement remain different capabilities.

#### 14.3. Concrete checkpoint freshness gap to qualify in existing source

Read the current [InteractiveSessionOwner][critical-ar-owner],
[private session record][critical-ar-domain],
[checkpoint storage port][critical-ar-ports] and [owner tests][handoff-ar-tests].
Pinned blob of owner source:
`5f4ac32bb91478a7a835866a9ed5507df4913777`.
This is a focused source observation, not an established production defect.

The current bounded owner implementation:
- opens generation 1 with a scoped durable record and fixed config;
- dispatches one admitted input only when ready, no pending control and no
  active/uncertain input (lines 142–178);
- checkpoint checks ready, no active input and no pending control, obtains
  opaque driver checkpoint, saves private payload under session/config scope
  and persists a checkpointRef (lines 358–371);
- restore requires closed status, no active input/pending control, nonempty
  checkpointRef and matching configRevision, then increments generation
  and connects (lines 374–383). Existing inspected test checkpoints, closes,
  rejects wrong config, restores generation 2 and refuses old ref.

The shown checkpoint guards do not require all admitted-but-undispatched
inputs to have been disposed, and the shown restore predicate does not
expose a captured history/settlement revision. Subsequent dispatch and
checkpoint freshness are distinct. This does NOT prove a stale native
restore bug: the opaque payload may be a locator to current persistent
conversation, not an immutable snapshot; driver/storage semantics and
lifecycle proof must be examined for each profile. The current synthetic
feature intentionally has bounded scope. Do not "fix" it blindly as part
of unrelated contained-turn or S1–S5 work.

The proposed whole-harness feature needs to distinguish two profiles:
- Mutable native locator: points to an evolving retained native conversation.
  Restore must validate the exact native incarnation and actual retained
  history/source basis. Locator age is not necessarily checkpoint age,
  and provider list/read metadata is not proof of model-visible history.
- Immutable checkpoint: captures state at a precise compatible boundary.
  Record or otherwise prove source session/generation, actual input/
  settlement and history basis, codec/config compatibility and integrity
  via the existing private owner/checkpoint port. A newer accepted/settled
  operation may make it stale for continuing the latest Work. Restoring an
  earlier checkpoint is an explicitly different branch/recovery intent,
  not transparent latest continuation. Never replay missing old accepted
  effects merely to reconstruct history.

Capture must coordinate with old admission and actual receiver dispatch,
not just a local process lock. For a first qualified snapshot profile:
(1) prevent new conflicting old dispatch admissions;
(2) settle active/queued predecessor disposition and required effects;
(3) capture at stable quiescent boundary with exact source basis;
(4) retain durable evidence of capture and reconcile any uncertain save/
publication; (5) complete required cutoff/custody before successor Work;
(6) compare restore basis against current lineage and grants.
There is no request to call existing close then checkpoint after close:
the current checkpoint requires ready state. Choose the minimal owner-local
quiesce/capture/close sequence compatible with current ADR and SPI, or use
fresh portable continuation if existing lifecycle cannot express it.
Avoid adding a generic pause API or another lock manager without an
actual counterexample. If snapshot save succeeds but reference commit
fails, account for bounded orphan cleanup using the owning storage contract;
do not delete a checkpoint that may have been committed under lost ACK.

For a mutable locator, verify provider readback and support for native
state freshness rather than invent a universal snapshot watermark.
Neither profile allows old callback grants or filesystem/remote effect
rollback. Native retention/deletion can race capture/restore; verify
ownership, compatible reader and retention at use time.

#### 14.4. Executed bounded freshness counterexample

A deterministic JS breadth-first state exploration was executed here.
It represents an immutable snapshot and abstract seal that cancels queued
undispatched intent. It does not simulate provider state or implement a
product command. It complements the prior 84/50-state authority example
and 18-case decision fixture.

State: head (0..2 settled turns), checkpoint (-1 means absent), queued,
active, sealed, closed, restored and stale flags. Initial head=0,
checkpoint=-1, flags false. Explore all enabled transitions until no new
states, deduplicating the full state; no transitions after restore.

| Action | Guard / update |
| --- | --- |
| admit | not sealed/closed/queued/active, head below 2; queued=true |
| start | queued, not sealed/closed/active; queued=false, active=true |
| finish | active; active=false, head++ |
| seal | not sealed/closed; sealed=true, queued=false (stipulated known undispatched cancellation) |
| snapshot | not closed/active, checkpoint differs from head; guarded version also requires seal; checkpoint=head |
| close | sealed and inactive, not already closed; closed=true |
| restore | closed, checkpoint exists; guarded version requires checkpoint=head; restored=true, stale=(checkpoint differs from head) |

| Policy | Reachable states | Stale successful restore | Fresh successful restore states |
| --- | ---: | --- | ---: |
| Snapshot at any idle instant | 48 | admit, snapshot, start, finish, seal, close, restore | 3 |
| Seal then snapshot + compare exact captured basis | 24 | None in this abstraction | 3 |

The counterexample is a snapshot taken while one input is queued but not
active, then that input completes before close. The naive policy restores
an older immutable snapshot as if it contained the completed input. The
guarded policy rejects that interpretation. It is not a claim that
Agent Runtime exhibits this bug or that these state counts measure
reliability. Actual mutable native locators, cancellation receipts, store
commit ambiguity, artifact retention, process custody, provider events
and semantic source changes are not represented. Actual cutoff is
stipulated. Translate the counterexample into existing owner/provider
conformance fixtures only when the chosen profile promises immutable
snapshot continuity. For mutable locators, test exact native readback
and stable incarnation instead.

#### 14.5. Queue and switch linearization: the user must know what will run

A common product ambiguity: A is running message 1, message 2 was already
accepted for A, the user switches to B, then enters message 3. "After current
turn" could accidentally mean drain the entire old queue, silently move
message 2, or stop message 1. These are different contracts. The existing
ADR-0091 queue and Agent Communication delivery ownership must remain
authoritative; define an explicit product cut boundary in the selected
profile. Recommended minimal first behavior: same sequential participant,
no unresolved accepted queue at switch acceptance or an explicitly
observed after-turn boundary. Reject/defer ambiguous old queued work
rather than implement generic queue migration.

For later supported queued switches:
- Not-yet-accepted drafts remain client state. They can be edited or have
  selection changed before normal command admission.
- An accepted product message retains occurrence identity and its original
  per-recipient delivery intent. Its runtime dispatch/operation may still
  be unclaimed. An explicit owner-local cancel/retarget decision must
  prove old disposition before admitting a new technical delivery, with
  stable product message and appropriate new technical identity. Never
  retarget an accepted RuntimeOperation in-place.
- A claimed/consumed/acceptance-unknown input is not movable by a queue
  operation. Preserve its original receipt and predecessor obligations.
- Decide whether after-turn means "after this accepted operation" or "after
  all previously accepted messages"; label exactly. First scope can
  require an empty old queue; user does not lose drafts. Any later
  migration/reorder profile has separate owner admission.
- New messages submitted after accepted switch intent bind to an explicit
  target admission/selection revision or remain pending at product owner
  until it resolves; no hidden old-target delivery or speculative B
  dispatch. Multiple rapid A→B→C changes may coalesce unaccepted UI drafts,
  but an accepted switch/cutoff remains a durable operation with receipt.
  Superseding it is an explicit command under current revision, not
  last-writer-wins. Cancel before cutoff and cancel after cutoff differ.
- Product read-model lag, browser reconnect or duplicate transport events
  cannot change these decisions. Stable occurrence and command identity,
  source-owned queue sequence and exact authority/target revision decide.

No new scheduler or broker needed. Use existing Run gate, Agent Communication
delivery records and AE sequential input claim/cutoff. Do not conflate
provider steering/sub-turn boundaries (Pi/OpenCode) with an accepted
product operation. The default UX should say after current turn unless
the exact smaller boundary is proven.

#### 14.6. Context lineage and preflight: refine the tricky cases

A) Causal/semantic freshness. An ordinal is not a complete context basis.
Same A native ID and same highest message number may conceal a changed
required instruction, edited branch, provider compaction, revoked access,
tool change or altered workspace. On return to A, include current
requirements and explicit supersession of old decisions, current
workspace/Work artifact evidence, and missing relevant original
occurrences. Old text is historical data, not new authority. Do not claim
that a delta erases already disclosed data or model beliefs. If required
obsolete material cannot safely be retained (including authorization/
confidentiality or incompatible context), choose clean portable context
under policy. Use Agent Context's existing source basis, manifest version
and validity checks; do not create a new causal clock or vector database.
Revalidate the relevant required revisions at dispatch, not every unrelated
UI metadata change. Avoid indefinite reassembly thrash: bounded stale
result/retry under owner policy; if live facts change, signal typed
pending/remediation. Context materialized is not model understood.

B) Branch and fork. A conversation branch, a native provider thread tree,
and a Git/workspace branch are separate concepts. Selecting old product
message cannot silently revert files, reset task acceptance or repeat a
deployment. First switch is linear only. A later fork must choose exact
source product occurrence, authorized source content and current or
explicitly materialized workspace. Vendor fork may remap message IDs,
copy current rather than historical attachments, inherit provider child
tree identity, or fail while source is busy. Revalidate selected source
boundary at actual fork, retain original provenance, allocate a distinct
product branch/Work arrangement when admitted, and reauthorize effects.
Source and fork remain independent; no automatic merge-back or execution
authority transfer from text summary.

C) Preflight vs preparation. Inspecting static capability/catalogue and
reading retained metadata are not necessarily the same as opening a
provider session, loading tools/plugins/MCP, warming a model, or running
workspace setup. Some open/restore paths have connection/resource and
tool initialization effects. Never label them read-only simply because
they have not sent the next prompt. Before predecessor barrier, allow only
independently admitted bounded non-conflicting preparation with explicitly
qualified effect class; otherwise defer opening until permitted.
Recheck actual selected adapter/config/grants and source basis at
admission. No speculative parallel warmup of all candidate agents for
latency improvement. If no proof of safe preparation, preserve old
executor until switch can be attempted, or truthful paused state after
cutoff. No distributed transaction with provider.

D) Tool and data compatibility. Native conversation reuse can retain
obsolete tool definitions, native tool identifiers, pending callbacks and
permission decisions. Same name is not same schema, grant or effect.
Provider adapters own translation and exact private compatibility
predicates. Current authoritative tool policy controls actual invocation;
old history cannot grant execution permission. Native replay of tool
results is historical context, not execution. Revalidate data egress
and source access when rendering/reading history; do not infer account
ownership from local provider discovery. Workspace source facts and
changed dependencies/config are separate from transcript. No universal
merge of serialized tool loops.

#### 14.7. Additional acceptance deltas, owner placement and stop rules

These are discriminating subcases of existing AC01–AC24 and CONT-0–6,
not another release gate or parallel implementation backlog. Put only
applicable ones into existing owner-local fixtures before the relevant
guarantee is advertised.

| Existing case / owner | Additional rejecting or positive observation |
| --- | --- |
| AC02/20, AR AE/adapter | Immutable snapshot before subsequent settled input must not restore as latest continuation; mutable native locator separately proves current retained state. Exact checkpoint vs closure/queue race and lost save/reference ACK. |
| AC04/05, AR + Run | Same vendor root sessionId but different thread IDs/forks; native message IDs remapped; account-filtered discovery returns unscoped legacy state; no wrong target or disclosure. |
| AC06/07/18, Run + Agent Communication + AR | A running, accepted queued input, rapid B then C intent, cancel before/after cutoff, delayed old receiver dispatch; stable original message/receipt, no hidden retarget, unrelated participant progresses. |
| AC12/14/15, Agent Context + AR | No-turn method updates instructions at later step; ACK alone not materialized. Same ordinal with changed required facts/compaction/revocation. Native stale context forces authorized reconciliation or clean portable path; preserve new prompt. |
| AC16/20/21, Workspace/PA/RS/AR | Same native session and changed workspace files, provider config/tool schema or credential route; explicit compatibility and revalidation. Native history revert/fork never rewinds external effects. |
| AC19/24, public API/UX | Desired model differs from actual next call; stream reconnect has no execution authority; after-turn label matches actual queue boundary; reset context distinct from new conversation and fork. |
| AC23, composition and SPI | Exact profile worksheet proves one adapter that only supports inline and one that supports no-turn; no fictitious method, no business-policy/provider DTO leakage; existing feature contract still independently embeddable. |
| AC22, capacity/context | No eager warmup or all-history native scans as default. Bounded context retention/capture/cleanup; compare native versus portable by measured useful completion, not cache assumption. |

Decision refinements: D2 must specify accepted-old-queue disposition and
cross-target barrier; D3 must distinguish mutable locator/immutable
checkpoint and actual capture/readback boundary, including old generation
semantics; D4 must settle no-turn/in-line evidence, current required source
basis and compaction/invalidation; D5 must specify preparation effect
classes and actual workspace/tool/data changes. D6 exposes only the
meaningful user distinctions. Keep first CONT-2 scope simple (manual,
completed turn, same Run/participant/direct conversation/workspace, no
ambiguous queued input); CONT-3 adds qualified native return. Do not
extend frozen Contained Agent Turn or claim all provider capabilities
from current synthetic SPI. Do not add generalized checkpoint conversion,
queue migration, causal event clock, fork/merge engine, global provider
registry, new scheduler, prewarming fleet, or summarization service.
If existing owner records and narrow ports can express the required facts,
extend those rather than create more domain objects.

Critical review lenses: (1) actual current AE source, (2) provider identity
and version mismatches, (3) checkpoint freshness and source boundary,
(4) causal context and branch semantics, (5) accepted queue/cancel and
effect uncertainty, (6) preparation and custody, (7) user-visible semantics
and support, (8) economics and minimalism. Author review only. No measured
production performance or reliability score improvement. Direction remains
conditional on exact owner decisions and qualification. Stop adding
research abstractions unless a real new counterexample changes the
selected contract; move the next concrete work to existing CONT-0
owner-local decision/implementation admission.

Additional sources (rolling official docs observed 2026-12-01; pinned
source read at exact revision, not installed provider qualification):

[critical-codex]: https://learn.chatgpt.com/docs/app-server
[critical-codex-readme]: https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md
[critical-claude]: https://code.claude.com/docs/en/how-claude-code-works
[critical-claude-fork]: https://platform.claude.com/cookbook/claude-agent-sdk-05-building-a-session-browser
[critical-pi-sessions]: https://docs.pi.dev/latest/sessions
[critical-pi-loop]: https://docs.pi.dev/latest/how-pi-works
[critical-opencode-api]: https://opencode.ai/docs/api
[critical-opencode-hooks]: https://opencode.ai/docs/build/plugins/server
[critical-t3-start]: https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/ProviderTurnStartService.ts
[critical-t3-delivery]: https://github.com/pingdotgg/t3code/blob/4374266d290a4bb35075be9835b00cccd5c9309a/apps/server/src/orchestration-v2/ContextHandoffDelivery.ts
[critical-ar-owner]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/application/use-cases/interactive-session-owner.ts
[critical-ar-domain]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/domain/session.ts
[critical-ar-ports]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/application/ports/outbound/interactive-session-ports.ts

Publication: research-only supplement to indexed implementation handoff.
Previous findings retained. Local Docs Protocol, independent review, actual
provider/PG/custody E2E and successful CI not claimed. Executed new evidence
is only the abstract 48/24-state exploration; source inspections identify
qualification questions rather than confirmed product regressions.

### 15. Continuity while work, behavior, composition and authority evolve

Research follow-up, **2026-12-01**. The question is broader than moving a
transcript from harness A to B: while an agent continues, requirements,
other agents' results, tool implementations, dependency selection, persistent
state and permissions can change independently. Correct continuation must
preserve the meaning and outcome of accepted work while admitting later
actions against the facts and authority their actual owners require.

This section refines D2–D6, T0–T7 and CONT-0–6. It does not accept OD-032 or
OD-033, change an ADR, introduce a new execution engine, require universal
live updates, or assign implementation to unrelated repositories. Runtime
v3 remains greenfield: existing source is an oracle/donor and evidence of
specific contracts, not a mandate to retrofit all legacy code. Product
owners retain their plans and qualification. Findings below are inspected
primary sources and engineering inferences; no new native product E2E,
database race experiment, hosted deployment or capacity benchmark was run.

#### 15.1. Separate the facts that change and keep their owners

The following seven axes are a review aid, not seven new aggregates, a fixed
public DTO, a global version vector or a central compatibility service.
An operation carries only the existing owner references needed to justify
its own decision. Package/API, wire, durable-format and qualification-profile
identities also remain separate where they cross a real boundary.

| Axis | Existing semantic owner and question | What must not be inferred |
| --- | --- | --- |
| Work | Work Coordination: which requirements, material dependencies and effect-equivalence rules govern this result? | A changed assignee or unrelated Task does not automatically invalidate this Work. A new technical operation ID does not make an old business effect new. |
| Context | Agent Context, source owners and workspace owner: which authorized facts were selected, considered and actually applied? | Highest message ordinal, native transcript presence or a summary is not current coverage, source access or proof of model understanding. |
| Behavior | Relevant feature/Agent definition, provider/configuration and tool-contract owners: which promised semantics was this request admitted under? | Same name, schema, model label or package version does not establish identical defaults, scope, failure behavior or effects. |
| Composition | Host consumes the plan/artifact/extension mechanisms required by its admitted profile. Fixed cohesive internals remain static imports; independently assembled capabilities retain adopted GM boundaries | Separately valid plan/lock/config observations need not describe the same usable selection. Dependency presence does not confer permission. |
| Activation | Run owns product target association; Runtime owns session/operation generation and technical dispatch/custody; LMU owns module replacement | A module generation is not a Run authority generation. A selected or prepared target is not an active or physically contained executor. |
| Authority | Configured product authority, Run, PA/RS and actual resource/effect owners enforce their scopes | A retained authority-basis snapshot, old approval, valid bearer token or pinned implementation is not indefinite permission. |
| State | Each feature owns its durable truth, invariant, conflict set, migration and receipt | Individually current rows, a client projection or a local draft do not prove a cross-object invariant or remote command acceptance. |

Source observations for this research round, separate from adoption; section
16 records the subsequent LMU/Sync refresh and architecture-status corrections:

| Owner route | Pinned observation | Status relevant to this refinement |
| --- | --- | --- |
| Orchestrator [ADR-0050][evo-orch-concurrency], [ADR-0078][evo-orch-federated], [ADR-0079][continuity-r5], [ADR-0114][evo-orch-pg] | `88e3d6081055b3d16b0369197729adab2fa2867d` | Accepted ownership/concurrency decisions. ADR-0114 applies native PostgreSQL to Fully Local as well as hosted; ADR-0050's earlier SQLite context is historical. |
| Orchestrator [OD-032][evo-od32], [OD-033][evo-od33], [OD-006][handoff-od6], [Work dossier][evo-work] | Same Orchestrator revision | Open tactical questions and maintained domain guidance. Candidate permits/state diagrams are not implemented public APIs. |
| Runtime [F01–F18/S1–S5][handoff-runtime-plan], [ADR-0091][continuity-r1], [interactive owner][critical-ar-owner] | `be8a55df3f5cf177a08fe7e2c5492c957872cbaf` | Accepted bounded interactive contract, planned v3 guarantees and inspected source are different evidence. Native continuation remains profile-specific. |
| LMU [H1/H2.1/H2.2 and coherent replacement basis][evo-lmu] | `60a409c3605a39c27d42fab5ad93d6bbf459eccb` | Active owner plan. Its documented step-loop candidate is not an already qualified production harness. |
| [Behavior Revisions contract][evo-revisions] | Application Primitives `97edd4076ff3d48e2b3206f79bfef2f7c8ec9fc8` | Implemented private TEST evidence comparator; no production/browser adoption or compatibility authority inferred. |
| [Composition contract][evo-gm], [offline client contract][evo-sync], [Platform boundary][evo-platform] | GM `e5bed69b096949346b9c2ffeed24850f86abd406`; Sync `1c26fae5b8bd5872e60faf433131d0a479a1068e`; Platform `3a5316bfa2949ab87b00406b08e4738d9f175568` | Existing independent owner seams. Sync reference contracts do not grant execution authority; Platform is not the continuity owner. Exact proposed boundary DTOs remain proposed. |

Use the [existing module/plugin research register][evo-plugin-research] for
package-closure, authoring and composition evidence. Do not duplicate it
here or promote an unmerged producer candidate by mentioning its design.

The decision basis is purpose-specific. Each owner says which changes are
material, how to compare its revision, what absence/unknown means, and when
to revalidate. Unrelated UI metadata should not cause a fleet-wide restart.
An unchanged revision is useful only within its owner's contract; it does
not prove that the owner never reused a revision incorrectly. A digest binds
bytes relative to a trusted reference; a verified signature can attest a
signer under the selected trust contract. Neither alone proves semantic
compatibility, authorization or a coherent simultaneous snapshot across
independent services.

#### 15.2. Industry mechanisms and the boundaries of the analogy

These are targeted primary-source observations, not a benchmark, defect
ranking, technology selection or complete audit of these projects. The
source ledger below fixes editions/commits or identifies rolling docs.

| Reference and observed mechanism | Useful consequence for Agent Teams | Limit that changes the design |
| --- | --- | --- |
| [Temporal Worker Versioning][evo-temporal-versioning]: pinned and auto-upgrade Workflow behavior; independent Activities and cross-deployment children have separate routing | State exactly which execution/dependencies the selected profile pins | Pinning a parent does not freeze every later provider dependency. A version pin cannot freeze external SaaS behavior. |
| [Temporal Continue-as-New][evo-temporal-can]: explicit new execution/history with passed state; handlers must be settled | Use a named boundary and explicit disposition of accepted inputs | It is not arbitrary native-stack migration. [Upgrade on Continue-as-New][evo-temporal-can-upgrade] is a separate preview option, not the default meaning of Continue-as-New. |
| [Temporal shutdown][evo-temporal-shutdown] and [sunset][evo-temporal-sunset]: cancellation, shutdown and version retirement have different conditions | Keep cutoff, completion, containment, recovery obligations and reclamation separate | A timeout does not prove physical drain; old query/recovery support can outlive active workflow work. |
| [OSGi Core 8 wiring][evo-osgi-wiring] retains old package wiring; [services][evo-osgi-service] unregister on bundle stop | Preserve the required execution domain and resource lifetime, not only old bytes/references | Retained class wiring does not imply a live service. Stale service-object use has no defined behavior; Java classloading is not JavaScript unload or remote fencing. |
| [Erlang/OTP 29.1.3 loading][evo-erlang-code] has explicit current/old code transitions; [release handling][evo-erlang-release] separately handles state conversion | Give coexistence, state conversion and retirement bounded contracts | Do not copy a fixed two-version limit, universal state converter or distributed atomic upgrade claim. |
| [MCP 2026-07-28 tools][evo-mcp-tools], [caching][evo-mcp-cache] and [multi round-trip requests][evo-mcp-mrtr] separate discovery, invocation and continuation | Preserve original offered binding and business command identity through late responses/retries | A changed-list notification, catalog hash, cache TTL or new JSON-RPC ID proves neither the old binding nor a new business effect. |
| [AIP-180][evo-aip180] distinguishes source, wire and semantic compatibility | Test old independently built consumers and their behavioral expectations | Identical schemas and successful compilation can miss a changed default or effect. Its public-API commitments are not automatically our internal/MVP policy. |
| [PostgreSQL 18 isolation][evo-pg-isolation], [application consistency][evo-pg-app] and [retry guidance][evo-pg-retry] | Name the invariant and conflict set; choose the existing owner's sufficient transaction/reservation mechanism | Several successful row CAS operations can still violate a shared invariant. Serializable does not transact an external effect or bypass retry/unknown-commit handling. |
| [Kubernetes API concepts][evo-k8s-api] and [version skew][evo-k8s-skew] | Give revisions a scope, handle expired cursors, test supported intermediate rollout combinations | Current resourceVersion ordering is scoped to API group/resource type, with extension caveats; it is not an ecosystem clock. Kubernetes's exact skew windows are not our support policy. |
| [Zanzibar][evo-zanzibar], [OpenFGA immutable models][evo-openfga-models]/[consistency][evo-openfga-consistency] and [SpiceDB consistency][evo-spicedb] | Distinguish policy model, relationship freshness and content/permission causality | A policy-model pin is not a grant snapshot. A fresh check does not make a later remote effect atomic with revocation. SpiceDB is comparative evidence, not a replacement for selected authority providers. |
| [GitLab migration guidance][evo-gitlab-migrations] and [post-deploy migrations][evo-gitlab-post] | Define which old/new readers and writers may coexist before destructive cleanup | Deploying old code is not a general rollback of persistent state. GitLab's Rails helpers/release counts are not portable mechanisms to import. |
| [GitHub merge queues][evo-github-queue] validate a combined candidate with current base and earlier queued changes | Bind evidence to the actual combined inputs admitted | Independently green producer and consumer commits do not prove the deployed combination; a merge queue alone does not qualify runtime behavior. No queue installation is proposed here. |

The positive lesson is explicit scope and transition evidence. The stronger
systems do not eliminate incompatibility or uncertainty; they identify
where these remain and define the supported response. Import those
distinctions into existing owner contracts, not their entire architecture.

#### 15.3. Bind the offered action without pretending to freeze the world

Apply [LMU H2.1][evo-lmu-offer] as the existing owner route. Distinguish:
(a) what the model was offered; (b) which semantic command and payload were
accepted; (c) which implementation/closure was selected; (d) what authority
the actual receiver requires now; and (e) what actually happened. These
facts can share references without becoming one universal manifest.

Example: a model saw `publish_report` whose current mode creates a draft.
While it is thinking, a configuration changes the default to send to an
external audience. The schema and display name remain identical. Routing
the old returned call through the newest catalog would change its effect.
The same error is possible when a dependency, account route or extension
order changes without editing the top-level tool declaration.

The narrow owner behavior is:

1. Before the action-capable model request, retain the closed offer actually
   made after filtering, aliasing and provider adaptation: scoped
   request/operation correlation, owner capability/contract,
   schema identity and relevant selected implementation/configuration
   references under the qualified profile. Keep provider IDs scoped to
   that request. Do not store credentials or private provider reasoning.
2. When the completed call arrives, resolve its original offer. Validate
   the original payload and effect scope, then the current owner grants,
   target conditions and fences. Acquire/reserve the supported execution
   domain atomically against its owner's retirement/cutoff decision: an
   admitted retained handle or a typed refusal. A lookup followed by an
   unprotected later acquisition is insufficient. Retain required resources
   through the promised settlement boundary; this prevents planned reclaim,
   not authority changes or external dependency failures. Use the existing
   owner admission protocol, not a database transaction held across
   model/provider IO.
3. If original execution is still available and permitted, complete the
   admitted action under that contract. If it is unavailable, withdrawn,
   incompatible or unprovable, return the owning typed refusal/hold. A new
   B offer is a new properly bound request, not a rewrite of an old receipt.
   A healthy claimed operation continues through its original owner path;
   an ambiguous handoff/outcome requires reconciliation. Neither goes back
   into the model as permission to repeat the effect merely because a
   generation changed.
4. Record the actual result against the original command. Release retained
   resources only under the existing lifecycle/replay-horizon rules.
   Retaining explainable historical offer facts does not authorize new
   execution on an old generation.

The settlement boundary must cover actual resource use. In the selected
[finite cooperative LMU profile][fit-lmu-usage], returning an iterator,
later callback or detached task does not retain its future work. A stream
or longer-lived session needs its owner's explicit consumption/finalization
boundary. A persisted active head also does not rehydrate executable ownership
or supply cross-process restart recovery.

Record the actual lifetime tree. The current [LMU ownership decision][fit-lmu-ownership]
keeps retained generations and still-borrowed infrastructure outside a parent
whose abort would invalidate them. Ending a turn/preparation scope must not
cancel resources still used by admitted work or an original authority call.
Transfer custody only at the owner's successful handoff and never dispose a
borrowed capability. Reuse the selected carrier: Promise/Resources and
[native Effect][fit-gm-effect] have different acquisition, error and release
contracts. Native interruption does not create a fabricated Promise cleanup
debt or authorize a second disposer. This is an integration constraint, not
an Effect migration or qualification of every harness.

**Discovery is weaker than admission.** MCP's paginated list can change
between pages; TTL is a hint, and cross-page consistency is not promised.
A deterministic hash of all returned pages proves what was received, not
that the combined selection existed at one moment. Prefer the narrow
selected dependency closure and a qualified owner coherence witness.
Bounded revalidation can detect observed drift; it cannot create coherence
or invocation-binding guarantees absent from the remote contract. Proceed
only within an explicitly qualified limited profile, otherwise use the
owning refusal/hold. Repeated full relisting cannot manufacture an atomic
snapshot during perpetual change.

**Local pinning is weaker than end-to-end behavioral pinning.** An immutable
adapter can still call a changing remote service. A future owner-qualified
successor could honor the original public contract without retaining the
original physical implementation, but this requires explicit compatibility
and effect semantics. It is not supplied by SemVer, a schema comparator or
this research. H2.1's current original-binding requirement is not relaxed.

**Transport retry is weaker than business retry authorization.** MCP's
multi round-trip pattern can require a new JSON-RPC ID while continuing
the prior request; its continuation state is not automatically single-use.
Use existing owner command/receipt and effect-equivalence contracts. Do not
invent a global replay ledger or derive business identity from transport IDs.
Temporal's [Activity contract][evo-temporal-activity] illustrates the same
gap: an external effect may precede a lost completion report. Durable replay
does not remove the need for the receiver's actual idempotency/outcome contract.

That contract includes namespace, payload equivalence and retention horizon.
The same ID is insufficient after the receiver forgets it or the account/API
namespace changes. [Stripe API v1][fit-stripe-idempotency] explicitly permits
key pruning after at least 24 hours and treats reuse after pruning as a new
request; its API v2 has different semantics. Do not import that duration into
our owners. [AWS's late-request discussion][fit-aws-idempotency] likewise ties
retention to the receiver/resource contract. Align permitted retries, offline
delay and recovery with the selected receiver guarantee. Beyond it, preserve
the original effect's uncertainty and use authorized reconciliation or an
explicit expired/unsupported retry disposition. Expiry does not establish
that the original effect did not occur; neither the old nor a fresh ID grants
safe replay. Keep the owner's
minimal required evidence rather than full payloads forever.

#### 15.4. Current authority needs an exact enforcement boundary

The concise rule "pin behavior, check current permission" needs a declared
linearization/enforcement point. There are at least three different risks:

| Risk | Required owner question | Sufficient evidence is not |
| --- | --- | --- |
| Stale authorization observation | Which authoritative state and consistency/projection boundary was checked? | A cached allow, unchanged policy model or historical grant receipt |
| Revocation after the check but before the effect | Does the target enforce the relevant authority/precondition at its action boundary? What is the supported weaker outcome if it cannot? | Rechecking immediately before network send or using a short TTL alone |
| Effect already accepted before revocation/cancel | What can be cancelled, reconciled or compensated, and who owns that decision? | A new harness, expired lease, cancelled local Promise or UI status |

[OD-032][evo-od32] already states the check/send limitation. Preserve it.
Do not strengthen a fresh preflight into a guarantee of no post-revocation
effect. The concrete target protocol must bind authority/preconditions to
the operation it accepts. Plain idempotency prevents some duplicates but
does not itself test a newly revoked grant. Where enforcement is absent,
classify the possible effect honestly and use the admitted reconciliation,
cancellation, compensation or manual-resolution path. Do not retry merely
because the response disappeared. [Chubby's sequencer discussion][evo-chubby]
is a useful historical example of receiver-side stale-owner rejection;
it is not proof of per-action ACL freshness in our system.

Policy model and live grants must also stay distinct. OpenFGA recommends
explicit immutable authorization-model IDs; with decision caching enabled,
its consistency choice affects whether new relationship writes are seen.
Pinning the model does not freeze relationships. Zanzibar's causal
authorization and SpiceDB's freshness tokens illustrate content/permission
ordering, while SpiceDB explicitly bounds a fully consistent check to its
read snapshot. None eliminates a later check/effect race. Do not copy
SpiceDB tokens into the selected OpenFGA interface or assume an unimplemented
token API. Product-source to authorization-projection lag is a separate
owner obligation from the provider's own cache consistency.

**Exclusion scope requires alignment before broader delivery.** ADR-0079
distinguishes RunParticipant bindings, Run authority and target inventory;
OD-006 retains exact participant/session cardinality. LMU H2.2 currently
uses the broader phrase about two action-capable runtime generations for
one Run authority generation. For this handoff the intended safety problem
is competing predecessor/successor activations of the selected continuity
target. Record the exact key and reconcile the wording through D2 and the
LMU owner before qualifying a multi-participant case. This text does not
silently redefine either contract. Work allows multiple executors; it does
not acquire a global one-executor mutex from a session-switch rule.

The positive witness matters: participant P switches A→B without conflicting
overlap, while permitted participant Q continues useful work. Preserve
existing Agent occupancy, resource restrictions and shared-target conflicts;
"unrelated" must follow the owners' actual conflict sets, not a different
display name or process ID.

#### 15.5. Business state, context freshness and offline work

**Material changes are owner-defined.** A completed result can remain valid
after an unrelated configuration edit and become invalid after a small
requirement change. Work's dossier explicitly distinguishes executor
assignment from material plan dependencies. Agent Context supplies current
required facts and provenance; Work decides whether those facts change
acceptance. Retain the original result as history when it cannot satisfy
the updated Work. Do not silently relabel an old result as completion of
new requirements, or force every observation to restart the whole agent.

**CAS protects its declared object, not every predicate.** Two agents can
read one remaining shared capacity unit, update distinct reservation rows
under correct row revisions and still over-reserve. Use ADR-0050 to name
the invariant, conflicting commands and smallest sufficient constraint,
conditional update, lock or Serializable owner transaction. Retry the
complete idempotent owner Unit of Work under its bounded policy; lost
commit acknowledgment is receipt reconciliation. Do not run plugins,
model calls or external effects inside a retried database transaction.
For a cross-context invariant, ADR-0078 requires one authoritative owner
and explicit commands/reservations/process coordination, not a distributed
mutex or a transaction spanning bounded-context stores.

**Offline intent remains intent.** Sync's reference client contract keeps
projection, local draft, submitted command and remote observation separate.
A command queued under old target/grants must retain its original request
identity, payload and expected revision on reconnect. The server admits
it against the current owning contract or returns conflict/denial; the
client does not silently mint a new ID or retarget the old command to B.
A newer draft survives an older receipt. An expired source cursor needs
the source's resynchronization protocol, not guessed event replay. A
recovered read model is not an execution permit, and merely clearing the
offline queue is not reconciliation of a possibly accepted command.

**Behavior Revisions stays a comparator.** Its A1 contract distinguishes
known optional absence, missing required evidence and explicit unknown;
it validates a closed owner-declared set and reports evidence changes.
It cannot infer compatibility, provenance, grants or whether a key should
have changed. Partial discovery must not masquerade as a complete set.
Use this private TEST implementation only through its eventual admitted
consumer path; this document adds no runtime dependency. The owner chooses
what an observed change means and whether it requires hold, reassembly,
new admission or no action.

#### 15.6. Upgrade, rollback and reclamation are separate transitions

A successful replacement can mean artifact publication, composition
selection, desired activation, effective activation or useful new behavior.
Report the actual stage. Qualification for producer P2 and consumer C2 in
isolation does not establish C1→P2, C2→P1, an intermediate deployment, or
rollback after P2 has written new state. Test only the combinations and
recovery directions the owner promises; do not create a mandatory Cartesian
product of every historical release.

Temporal's [pinned Workflow recovery guidance][evo-temporal-recovery]
separates stopping new traffic to a bad version from recovering executions
already on it. A reset is not automatically idempotent. This supports the
distinction; it does not adopt Temporal reset semantics for native sessions.

GitLab's staged schema changes show why persistent-state compatibility must
outlive code rollout: an old process can retain a schema/default assumption,
and destructive removal cannot be undone merely by deploying old code.
Use existing feature migration and compatibility windows, or a qualified
quiescent replacement. Do not copy Rails mechanisms, require universal
dual-writing, or keep every old format forever.

Rollback is a fresh current transition. It may select older implementation
bytes while still requiring current Work facts, permissions, state-reader
compatibility and predecessor barriers. It does not decrement authority,
resurrect a cut operation, undo remote effects or erase unknown outcomes.
Test the rollback request's own idempotency and result as well. When old
code cannot read the current retained state, prefer explicit refusal or
the owner's supported forward repair over a fictional reversible switch.

Keep these observable obligations separate in existing Runtime/LMU records:

- new admissions stopped;
- admitted operations settled or explicitly uncertain;
- old action capability contained to the promised scope;
- required output consumed/accounted for;
- remaining query, recovery, receipt and cleanup obligations retained;
- resources actually released and eligible artifacts reclaimed.

The Temporal SDK shutdown counterexample is direct: timeout/cancel does not
necessarily mean the Activity ceased. OSGi separately illustrates a retained
reference with a stopped service. Therefore an old generation's deletion
depends on its real obligations, not a timer or zero current UI turns alone.
Conversely, retaining a compatible history reader or cleanup path does not
authorize arbitrary new work on withdrawn code. Preserve Runtime F05–F07,
F12–F14 and LMU retention/renewal semantics with finite count/byte/time
budgets and honest debt; on exhaustion, hold/refuse the next optional
activation or use the selected restart profile instead of hiding unfinished
work. Exhaustion cannot postpone stop/revocation or permit new actions on
withdrawn code.

#### 15.7. A small implementation route and three stale-offer options

Keep the selected first scope: manual after-turn continuation, one selected
participant, same admitted direct Conversation/Work/workspace and no
ambiguous accepted old queue. CONT-0 first records existing owner decisions
and the actual gap; CONT-2 proves fresh portable continuation; CONT-3 adds
qualified native affinity. LMU H1 is a terminal/turn continuation boundary.
H2 is conditional on a real supported application-controlled step loop;
tool notifications or an apparently idle stream do not establish it.

One still-useful D5/LMU profile question is which disposition to support
when an update can retire the original tool binding while a model request
is pending, **before effect admission**, with no earlier ambiguous effect.
Choose any retention policy before releasing the usable old domain. If
that domain is already unavailable, option 2 cannot resurrect it; only
option 1 or a separately admitted option 3 applies. The options share the
promise of no silent reinterpretation; their availability and lifecycle
envelopes differ. They are not competing ecosystem architectures.

| Option and conditional recommendation | Principal tradeoff and falsifying case | Incremental P / T LOC; engineer-days | U / N / C |
| --- | --- | --- | --- |
| 1. Explicit refusal/hold, then a newly admitted offer/request when permitted. Baseline where old binding cannot be retained. | Smallest surface; useful progress waits. Reject before effect, preserve original occurrence/receipt and draft; a claimed/unknown old effect cannot enter this path. | P 200–600; T 400–1,000; 3–6 days | 9 / 8 / 3 |
| 2. Reserve the original usable execution domain and retention budget before retirement, then drain under current authority. Use where the existing LMU/Runtime profile actually supports it. | Better continuity; resource/state dependencies must remain usable. No late resurrection after release and no continuation through withdrawn authority. Counterexample: retained function exists but its service/connection is closed. | P 600–1,600; T 900–2,200; 7–16 days | 8 / 8 / 6 |
| 3. Explicit owner-qualified compatible successor honoring the original contract. Conditional future profile only after owner admission. | Can reduce retained generations; semantic/state/effect proof is harder. Old independently built consumer with changed defaults exposes false compatibility. No generic argument rewriter. | P 1,200–3,000; T 1,600–3,800; 14–30 days | 5 / 7 / 8 |

These are planning judgments for one existing feature/Host seam with admitted
prerequisites, not measured reliability or a total feature estimate. P is
handwritten production/integration code; T is tests/fixtures. Excluded:
new harness/step loop, native adapters, packaging/release changes, migration
platforms, UI redesign, generated/vendor code and this documentation.
U is confidence in fit, N expected reliability within the row's limited
promise, C implementation/maintenance complexity (higher is worse), all
1–10. Estimate confidence is **3/10** until the actual owner gap audit.
Do not add overlapping alternatives to section 11's historical estimate.
If the existing profile already supplies a required mechanism, its additional
production-code cost can be zero; first measure the actual missing seam.
Retention also costs resources and delays reclamation, independently of LOC.
The N scores do not rank availability or prove one scope safer than another.
This research update itself changes documentation only: production/test LOC
added for the proposed capability is zero.
Options 1 and 2 complement the current H2.1 rule; option 3 must not be
smuggled in as an interpretation of it. No production option is selected
by merging this research.

Where [current GM CMS][fit-gm-revisions] applies, provider and consumer
capability revisions still match exactly. A successor honoring an unchanged
original contract is different from admitting a changed contract revision.
Revision windows require the owner's existing evolution decision; option 3
creates no local range resolver, descriptor rewrite or second compiler.

#### 15.8. Six joined scenarios inside existing acceptance

These scenarios add discriminating subcases to AC01–AC24, CONT-0–6 and
existing owner fixtures. They are not six new global gates or a product
rollout assignment. Each row describes separate controlled subcases, not one
test with every fault at once. First prove a useful completion of the affected
operation under the same supported profile with satisfied prerequisites,
then introduce each relevant fault at its named boundary. An always-refuse
implementation does not pass. Check absence of the specific forbidden effect.
Use deterministic barriers/failpoints and actual owner ports, not sleeps or
a Boolean-only simulated success. Combine faults only to test a concrete
remaining interaction.

Apply only subcases belonging to the selected admitted profile. In the
first bounded scope, sibling progress can be independently admitted work
or another Run; same-Run multi-participant coverage requires the D2/OD-006/
LMU alignment above. Offline sync, plugin replacement and schema evolution
are conditional owner integrations, not prerequisites for every CONT-2
portable switch.

| Scenario and existing route | Controlled change/fault points | Observable positive and rejecting result |
| --- | --- | --- |
| **Work/context change during A→B** — AC01/06/14/22; D2/D4; CONT-2; Work, Context, Run/OD-033 | Change a pinned material requirement after context assembly, leave an unrelated edit as control; deliver old completion late; allow independent participant Q | Material mismatch reconciles before the affected action/acceptance; old result remains attributed history. Unrelated edit does not invalidate useful work. P has no conflicting predecessor/successor overlap; Q progresses under its own valid constraints. |
| **Plugin/tool update while a model response is pending** — AC07/10/14/23; D5; LMU H1/H2.1/H2.2 | Same-name/schema behavior change; dependency/config drift; mixed catalog pages; acquisition/retirement race; withdraw A; close retained service; separately end the turn/preparation parent while admitted work still uses a dependency; escaped lazy work; lost effect ACK | Original offer/payload/receipt retained. Qualified original execution or explicit refusal; no silent B routing or resurrection. Actual borrowed resources survive the supported parent transition to their promised settlement; unsupported escaped work cannot claim retention. Unknown effect remains unknown; newly admitted B work succeeds after required settlement. |
| **Offline command after generation/state advance** — AC06/07/09/19/24; Run/Communication and Sync owner | Queue original command, advance target and relevant state/authority, expire feed cursor, reconnect, duplicate delivery, edit a newer local draft | Stable original command outcome or typed stale/denied conflict. No auto-retarget/new ID; unknown commit reconciles. Current projection resynchronizes; older receipt does not erase newer draft; authorized unaffected commands still work. |
| **Switch combined with revocation** — AC07/16/17/18; D2/D5; PA/RS, Run and OD-032 effect owner | Revoke before admission; separately after final check but before target acceptance; separately after target acceptance with lost ACK; delay old send/callback; repeat cancel | Actual receiver rejects when its profile can enforce the condition. Possible/accepted-before-revoke effects retain truthful confirmed/unknown outcomes and the admitted resolution, never false prevention or automatic re-execution. Receipt readback follows its own current authorization. Scoped control and unrelated permitted work remain usable. |
| **Concurrent producer/consumer/state evolution** — AC14/21/23; EF/GM/Host, public contract and invariant owners | Run independently built C1 against P2, supported mixed versions, changed default and distinct-row concurrent reservations; separately force confirmed serialization abort and lost commit ACK | Promised combinations work on exact artifacts/config; incompatible combinations refuse before execution. Real PostgreSQL preserves the invariant: confirmed retryable abort re-reads the changed predicate in the full bounded idempotent UoW with the same command ID; uncertain commit resolves its original receipt before retry decisions. Separate green builds are insufficient. |
| **Rollback after state/effects/rights changed** — AC02/20/21/22; D3/D5; CONT-3; Runtime F13/F14 and state owner | B writes new state and performs an effect; revoke grant; request A; expire checkpoint; retain old reader/cleanup obligation; advance optional updates to the configured retention limit, then settle/release the final obligation; repeat rollback | A resumes only on supported state/current authority, otherwise explicit supported repair/refusal. No resurrected permission, repeated effect or erased uncertainty. Budget exhaustion bounds optional activation while preserving permitted useful work and control/recovery; eligible resources are reclaimed after release. Completion is not inferred from timeout. |

Evidence records use the owning fixture's exact source/artifact/profile,
configuration and original command/effect correlations. For database races,
use real concurrent PostgreSQL and force the conflicting interleaving.
For native continuation, qualify the actual SDK/CLI, account route and
custody/receiver capability in disposable authorized environments. Packed
consumer conformance, native provider behavior and hosted production
qualification remain separate claims. Do not generate the expected answer
from the same resolver or policy function being checked.

#### 15.9. Scaling the same semantics without global invalidation

One agent should not require a new always-on coordination service. Ten
thousand active agents should not require serializing every change through
one global revision or rebuilding every context on every notification.
Those are design constraints, not capacity demonstrated here. Reuse the
owners' existing partitioning, queues, reservations, change feeds and
bounded selection; introduce an index only when the actual query requires
it and its authority/rebuild semantics are known.

For CONT-6 and Runtime C0–C3, measure the selected workload's useful
completions, invalidation fanout, context reassembly/retry count, oldest
pending transition, retained generations/bytes, uncertain outcomes, cleanup
debt and control latency under churn. Distinguish active model executions,
admitted/queued work, controller fixtures and dormant identities. A 10k
identity demo or large module graph is not a 10k-active-agent result.

Bound the real amplification: a changed shared tool can invalidate many
pending offers; delayed operations retain old generations; retries and
descendant work consume existing causal/resource budgets. Only an owner's
coalescible state-head notifications may collapse into the latest state.
Accepted commands, stop/revocation obligations and uncertain effects cannot
be discarded by debounce. A hot tenant or perpetual editor must not starve
control, recovery or unrelated useful work. Use the existing OD-033
progress/wait/retry policy; no new universal scheduler or autonomous
replanning loop follows from this section. Under stable relevant inputs and
available permitted dependencies, a held transition must resume or reach its
owner's bounded terminal outcome. Perpetual material churn may prevent that
particular transition from succeeding; it does not justify lost control or
starvation of unrelated permitted work.

#### 15.10. Critical review, decision handoff and stopping point

Three independent research/critique agents covered (1) durable execution,
database consistency and distributed rollout, (2) tool/plugin contracts,
runtime upgrade and native session semantics, and (3) current internal
ownership and evidence status. The author separately checked authority
freshness, migration/combined-input evidence and integrated the findings.
This is independent review of bounded topics, not three independently
executed product test suites or an approval authority.

The first pass changed the recommendation in concrete ways:

| Challenged simplification | Correction retained in this handoff |
| --- | --- |
| A pinned execution keeps all dependencies unchanged | Name the pin domain; independent Activities, remote providers and configuration can evolve separately. |
| An old reference is enough to drain old work | Preserve usable services/resources and actual terminal/containment evidence; bound retirement obligations. |
| Recheck permission immediately before send | Specify the actual receiver guarantee and the remaining check/effect race; idempotency alone is not revocation enforcement. |
| One active generation per Run | Reconcile the exact target/participant exclusion key with ADR-0079/OD-006 and LMU; prove sibling progress. |
| An unchanged schema or complete list hash proves compatibility | Test behavior; establish relevant coherent basis; do not infer snapshot coherence from pagination/hash. |
| CAS or a global revision solves concurrent updates | Name the material dependency/invariant/conflict set and use its owner's existing sufficient mechanism. |
| Rollback restores the previous world | Treat it as a new authorized transition preserving present state, effects and recovery obligations. |

All three agents then reviewed the integrated section in a second pass.
The author applied the substantive corrections: retention must precede
resource release; healthy claimed work stays on its execution path;
generation acquisition must race safely with retirement; relisting cannot
create missing remote coherence; digest and signer provenance differ; and
GM/EF remain conditional composition choices. The acceptance matrix now
separates confirmed database abort from unknown commit, includes effect
acceptance before revocation/lost ACK, forces retention exhaustion and
eventual reclamation, and requires a useful positive control for the affected
operation. Same-Run sibling coverage is conditional on owner alignment.
These review fixes do not settle the open product decisions or qualify an
implementation.

Next durable handoff, **inside CONT-0**, is a short owner-local record of:
the selected target/exclusion key (D2), checkpoint profile and capture basis
(D3), current material context/source requirements (D4), exact offered-tool
and target enforcement profile (D5), and user-visible pending/refusal/recovery
outcomes (D6). Link the relevant row of section 15.8 and keep accepted/open/
implemented/qualified/adopted status separate. Refresh live owner sources
before taking the next implementation step. Cross-repository readers should
follow the existing owning record; this research is not a second authority.

Stop expanding research when the unresolved item no longer changes an
owner contract, the selected first slice or a falsifying test. Do not add
a universal continuity DTO/service, compatibility oracle, global epoch,
authorization cache, generic state converter, distributed transaction,
second plugin resolver or all-products release train. A concrete unresolved
owner decision can remain open without blocking independent S1–S5 work.

#### 15.11. Additional source identities and evidence limits

Internal links below are immutable observations. External MCP/AIP/OTP
source links are pinned; OSGi and PostgreSQL use explicit editions. Other
primary documentation was read on 2026-12-01 and may change. New upstream
features do not migrate any frozen Agent Teams protocol or release profile.
The Chubby and Zanzibar papers are historical primary literature, not an
audit of the services' current implementations. Sources establish their
documented boundaries; proposed Agent Teams consequences are inferences.

[evo-orch-concurrency]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0050-capability-owned-hosted-concurrency.md
[evo-orch-federated]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0078-federated-consistency-evidence-gate.md
[evo-orch-pg]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0114-canonical-backend-stack-and-distributed-role-adoption.md
[evo-od32]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#candidate-execution-semantics
[evo-od33]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md
[evo-work]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/domain/contexts/work-coordination/README.md
[evo-lmu]: https://github.com/agent-teams-ai/live-module-updates/blob/60a409c3605a39c27d42fab5ad93d6bbf459eccb/docs/plans/competitive-extension-implementation-plan.md
[evo-lmu-offer]: https://github.com/agent-teams-ai/live-module-updates/blob/60a409c3605a39c27d42fab5ad93d6bbf459eccb/docs/plans/competitive-extension-implementation-plan.md#h21--offered-tool-contract-and-actual-admission-boundary
[evo-revisions]: https://github.com/agent-teams-ai/application-primitives/blob/97edd4076ff3d48e2b3206f79bfef2f7c8ec9fc8/docs/architecture/package-contracts.md#a-behavior-revisions--reference-set-evidence
[evo-gm]: https://github.com/agent-teams-ai/get-modular/blob/e5bed69b096949346b9c2ffeed24850f86abd406/docs/architecture/current-contract.md
[evo-sync]: https://github.com/agent-teams-ai/sync-foundation/blob/1c26fae5b8bd5872e60faf433131d0a479a1068e/docs/integration/offline-client-contracts.md
[evo-platform]: https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/platform-orchestrator-boundary.md
[evo-plugin-research]: https://github.com/agent-teams-ai/engineering-research/blob/4ab90d4cbf4a8e458892378dd7731d9fe98db882/docs/studies/headless-plugin-and-module-architecture-2026-11-30.md#maintained-evidence-and-priority-register-2026-11-30
[evo-temporal-versioning]: https://docs.temporal.io/worker-versioning
[evo-temporal-can]: https://docs.temporal.io/develop/typescript/workflows/continue-as-new
[evo-temporal-can-upgrade]: https://docs.temporal.io/production-deployment/worker-deployments/worker-versioning/upgrade-on-continue-as-new
[evo-temporal-activity]: https://docs.temporal.io/activity-definition
[evo-temporal-recovery]: https://docs.temporal.io/production-deployment/worker-deployments/recover-pinned-workflows
[evo-temporal-shutdown]: https://docs.temporal.io/encyclopedia/workers/worker-shutdown
[evo-temporal-sunset]: https://docs.temporal.io/production-deployment/worker-deployments/worker-versioning/sunset-and-gc
[evo-osgi-wiring]: https://docs.osgi.org/specification/osgi.core/8.0.0/framework.wiring.html
[evo-osgi-service]: https://docs.osgi.org/specification/osgi.core/8.0.0/framework.service.html
[evo-erlang-code]: https://github.com/erlang/otp/blob/7b8fb15471dbd48099aef8ab676d0784cf6d9291/system/doc/reference_manual/code_loading.md
[evo-erlang-release]: https://github.com/erlang/otp/blob/7b8fb15471dbd48099aef8ab676d0784cf6d9291/system/doc/design_principles/release_handling.md
[evo-mcp-tools]: https://github.com/modelcontextprotocol/modelcontextprotocol/blob/fc5ae9668276a3acec47edcc16ef80f2e522c0f9/docs/specification/2026-07-28/server/tools.mdx
[evo-mcp-cache]: https://github.com/modelcontextprotocol/modelcontextprotocol/blob/fc5ae9668276a3acec47edcc16ef80f2e522c0f9/docs/specification/2026-07-28/server/utilities/caching.mdx
[evo-mcp-mrtr]: https://github.com/modelcontextprotocol/modelcontextprotocol/blob/fc5ae9668276a3acec47edcc16ef80f2e522c0f9/docs/specification/2026-07-28/basic/patterns/mrtr.mdx
[evo-aip180]: https://github.com/aip-dev/google.aip.dev/blob/82b472734ab1ef75716ce35cdbeffe03506a6f81/aip/general/0180.md
[evo-pg-isolation]: https://www.postgresql.org/docs/18/transaction-iso.html
[evo-pg-app]: https://www.postgresql.org/docs/18/applevel-consistency.html
[evo-pg-retry]: https://www.postgresql.org/docs/18/mvcc-serialization-failure-handling.html
[evo-k8s-api]: https://kubernetes.io/docs/reference/using-api/api-concepts/
[evo-k8s-skew]: https://kubernetes.io/releases/version-skew-policy/
[evo-zanzibar]: https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/
[evo-openfga-models]: https://openfga.dev/docs/getting-started/immutable-models
[evo-openfga-consistency]: https://openfga.dev/docs/interacting/consistency
[evo-spicedb]: https://authzed.com/docs/spicedb/concepts/consistency
[evo-chubby]: https://www.usenix.org/legacy/event/osdi06/tech/full_papers/burrows/burrows.pdf
[evo-gitlab-migrations]: https://docs.gitlab.com/development/database/avoiding_downtime_in_migrations/
[evo-gitlab-post]: https://docs.gitlab.com/development/database/post_deployment_migrations/
[evo-github-queue]: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue

### 16. Architecture fit and minimum commitments

Follow-up architecture review, **2026-12-01**, after section 15. The durable
direction remains a small product-owned continuation over independently
usable Runtime and foundation capabilities. The review corrects concrete
handoff wording above: the selected Temporal production route, Context/Run
sandbox admission versus broader proposals, private provider-instance affinity,
the current separate-context-application contract, and early library design
for named planned consumers. Historical research is retained as dated evidence.
Read current owner decisions before treating an older comparison as authority.

#### 16.1. Define the expensive boundaries; defer mechanisms by trigger

The table applies at the relevant dependent boundary, not before every
unrelated Runtime or foundation task. It is a review aid inside CONT-0 and
D1–D6, not another roadmap or required service. A library and a feature need
not map one-to-one to a package, process, schema, repository or deployment.

| Fix before the dependent promise | Reuse under the current owner/profile | Defer until the concrete trigger |
| --- | --- | --- |
| Semantic owner, public consumption boundary and behavior/compatibility promise | Existing public ports, applicable SDK standards and the required contract/implementation package split. Named planned consumers can justify foundation design; private same-release helpers remain small. | Stable public SPI publication needs its existing conformance gate; unnamed hypothetical consumers do not justify a new continuity-wide SDK, adapter registry or package per method. |
| Product Agent/occupancy, RunParticipant, RuntimeSession/generation and private ProviderHostInstance identities | Run authority/occupancy and AR session/custody. Shared backing topology does not merge private bindings or authorize broad shutdown. | Wider participant topology or private-instance reuse only after D2/D3 and the owning successor contract; no general session-slot allocator. |
| What context evidence makes the chosen target eligible | Current immutable manifest/application boundary. D4 admits the smallest missing Conversation-derived continuation behavior; preserve actual separate-application semantics. | ContextLineage aggregate, broad invalidation/retrieval and inline-first-input only for an admitted requirement; no mandatory model suite inferred from a domain vision. |
| Owner command transaction, original child IDs and restart progress | Accepted Run transaction plus feature outbox/reconciliation and Orchestrator's selected Temporal adapter. Independent Runtime consumers retain their own narrow integration. | The exact continuity workflow placement is still owner work; no second engine, generic state machine DSL or recovery service beside the selected route. |
| Finite call, consumed stream or owned session; custody and actual lifetime tree | Current LMU profile and the consumer's admitted Resources or native Effect carrier. The owning scope outlives its admitted use; borrowed resources retain their real disposer. | Hot step switching, escaped streams and cross-process recovery only when that profile is supported and required. A controlled restart remains a valid declared profile. |
| Exact offered contract, selected implementation and affected ownership domain | GM's existing exact revision binding and prepared composition; EF supplies admitted artifact facts, while Host owns product policy. Fixed helpers stay static inside the adopted composition rules. | Revision windows, selective replacement or extra graph indexes only through the existing owner work and applicable trigger. No consumer-local SemVer resolver or second package manager. |
| Command equivalence, receiver deduplication namespace/window and evidence retention | Existing receipts, explicit retry eligibility and unchanged unknown-effect facts. [Sync's current consumer route][fit-sync-consumer] separates accepted, observed and expired receipt availability; expiry does not prove no effect. | Longer offline/retry windows require a supported receiver/reconciliation contract; no promise that a permanent UUID alone prevents duplication or that all payloads are kept forever. |
| Progress observation basis, supported control actions and independent useful work | Existing SDK/query/projection, exact intent/target correlation and actual receiver checks. Platform's managed policy and Sync's client projection remain separate from execution authority. | Rich diagnostics, automatic relocation and larger capacity mechanisms only for an admitted need and evidence; no global readiness flag, fleet epoch or per-agent coordination service. |

For module authoring, extension dependencies and compatibility evolution,
follow the [maintained plugin research route][fit-plugin-route] and its
existing PF/owner decisions. A static helper is not a competing production
assembly inside a GM-mandatory Host. A selected root's dependency closure is
also not every consumer affected by replacing a shared provider. Use the
current whole-domain profile when sufficient. A selective-replacement promise
requires qualification at its existing owner boundary using actual affected
bindings, retained consumers and unsplittable ownership units. An impact
preview alone does not establish selective application. Reverse graph edges
do not authorize disposal of borrowed owners.

#### 16.2. Keep one supported profile concrete

Record the selected continuation profile in the existing owner task/plan,
using already owned identities: admitted source/artifact and environment,
actual session/provider/configuration boundary, context application evidence,
finite/stream/session settlement, receiver enforcement and retry horizon,
predecessor disposition, restart path and explicit unsupported outcomes.
This is enough information to assess the promise, not a new universal DTO,
capability oracle or central profile database. Public capability claims must
describe actual supported behavior; a method name or Boolean is not its proof.

Keep semantic retry ownership explicit. An SDK transport retry, Activity
retry and product recovery loop must not reset the original business-command/
effect identity, extend its overall deadline or replenish its admitted retry
allowance. Per-attempt transport IDs and timeouts may follow their own protocol
within those bounds. Reuse each existing layer's supported controls;
do not add a global retry coordinator. [AWS's retry analysis][fit-aws-retries]
shows how independent retry layers amplify calls and qualify its single-point
recommendation for low-cost operations. Our inference is to inventory the
actual stack, bound its attempts and leave unknown effects with their owner,
not to force every nested layer to implement one new retry interface.

The first useful delivery still follows CONT-0→CONT-2: manual after-turn
portable continuation in one admitted participant/Conversation/Work scope.
Inventory which owner extensions really remain before estimating code.
Reusing an existing port or recovery mechanism can require zero new production
code at that seam. A representative foundation fixture may precede product
assembly; its result does not admit the broader Context/Run model or qualify
native continuation. For this first CONT delivery, native return and LMU H2
remain later, separately qualified profiles with current binding and authority
rules; independently assigned owner work can continue in parallel.

The new falsifiers fit existing acceptance: AC09's commit-before-wakeup crash,
AC10/21's receiver scope/horizon expiry, AC19/24's old ready observation,
and section 15.8's parent-scope closure or escaped lazy work. Keep a useful
positive control and independent expected outcomes. These are scoped
implementation obligations, not tests executed by this documentation review.

#### 16.3. Review result and evidence status

Three read-only research tracks checked owner alignment, modular lifecycle
and minimal crash/retry/observation semantics. The author inspected the
decisive owner text and primary comparisons and corrected the maintained
handoff in place. All three tracks reviewed the integrated draft in a second
pass. Four further wording corrections were applied: impact preview versus
selective application, private implementation dependencies versus public data
contracts, business identity versus per-attempt transport identity, and retry
expiry versus the original effect's unknown outcome. Earlier acceptance
controls remain alongside the added failure cuts. This review creates no new
accepted ADR, implementation admission, public SPI or runtime qualification.

The strongest simplification is to avoid constructing proposed domain models
or duplicate coordination before their invariant is needed. The investment
to keep is an explicit owner, independently consumable contract where required,
actual lifetime, stable command/effect semantics and truthful evidence. Those
choices become expensive to retrofit after consumers and durable data exist.
A new abstraction must identify the concrete owner promise and counterexample
it resolves; if existing owned behavior already satisfies them, stop adding it.

Fresh source observations for this follow-up:

| Source | Observed revision and limit |
| --- | --- |
| Runtime, Orchestrator and Central | Unchanged at `be8a55df3f5cf177a08fe7e2c5492c957872cbaf`, `88e3d6081055b3d16b0369197729adab2fa2867d` and `6621fe57f25f4fbb44afb81733b6edaba2495832`. Accepted engine/boundary decisions, admitted sandbox features and broader proposed models retain distinct status. |
| GM and Extension Foundation | GM `e5bed69b096949346b9c2ffeed24850f86abd406`; EF `65233d072c7010938b1d641ff70b1341769d76fb`. Exact revisions, construction carriers and SPI admission are owner contracts; an open EF proposal linked by another plan is not part of this main baseline. |
| LMU | `1cec6a1b93016d3ae92fe0b2c03764b4e5a770d4` refreshes the earlier section 15 observation. The ownership decision and cooperative-usage guide define bounded lifetime/transfer; they do not qualify every native harness or restart profile. |
| Sync | `c4c7b4aab8ca3f0b0171dd4a66e33f2d48cd2eac` refreshes the earlier reference observation. Consumer readiness still distinguishes reference Hosts, product admission and production access/retention policy. No sync-triggered execution or extra Runtime journal follows. |
| Targeted industry comparisons | AWS outbox, retry and late-request guidance; Stripe API v1 idempotency (with explicit v2 distinction); Kubernetes conventions at `3fee69ad263e629006d328e6635eaa1f99fc6bd7`. These add precise counterexamples, not a new stack choice or competitor benchmark. |

[fit-temporal-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[fit-run-promotion]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0101-run-specific-rosters-coordination-and-exclusive-agent-occupancy.md
[fit-contract-authoring]: https://github.com/agent-teams-ai/.github/blob/6621fe57f25f4fbb44afb81733b6edaba2495832/docs/engineering-quality-standard.md#contract-first-module-and-plugin-authoring
[fit-ef-model]: https://github.com/agent-teams-ai/extension-foundation/blob/65233d072c7010938b1d641ff70b1341769d76fb/docs/architecture/extension-model.md#extension-ready-not-plugin-first
[fit-lmu-ownership]: https://github.com/agent-teams-ai/live-module-updates/blob/1cec6a1b93016d3ae92fe0b2c03764b4e5a770d4/docs/decisions/0003-composed-runtime-ownership.md#composition-and-initial-transfer
[fit-lmu-usage]: https://github.com/agent-teams-ai/live-module-updates/blob/1cec6a1b93016d3ae92fe0b2c03764b4e5a770d4/docs/architecture/cooperative-operation-usage.md
[fit-gm-revisions]: https://github.com/agent-teams-ai/get-modular/blob/e5bed69b096949346b9c2ffeed24850f86abd406/docs/architecture/common-assembly.md#module-packages-and-contracts
[fit-gm-effect]: https://github.com/agent-teams-ai/get-modular/blob/e5bed69b096949346b9c2ffeed24850f86abd406/packages/effect/README.md
[fit-sync-consumer]: https://github.com/agent-teams-ai/sync-foundation/blob/c4c7b4aab8ca3f0b0171dd4a66e33f2d48cd2eac/docs/integration/consumer-readiness.md
[fit-plugin-route]: headless-plugin-and-module-architecture-2026-11-30.md#agent-start-here
[fit-stripe-idempotency]: https://docs.stripe.com/api/idempotent_requests
[fit-aws-idempotency]: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
[fit-aws-retries]: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
[fit-aws-outbox]: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
[fit-k8s-observations]: https://github.com/kubernetes/community/blob/3fee69ad263e629006d328e6635eaa1f99fc6bd7/contributors/devel/sig-architecture/api-conventions.md

## Reference infrastructure follow-up — 2026-12-07

These dated observations refine existing catalog rows 47 (PostgreSQL) and 27 (Temporal) and MR-17, not a new product comparison. Conductor OSS (workflow engine) is distinct from the commercial coding-agent Conductor dossier.

### Catalog 47 / MR-17 — failed acquisition cannot release another owner

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove; P0 before the selected concurrent custody guarantee. Late-change exposure: durable owner identity and mutation/release predicates, not a reason to replace the storage engine.

**Evidence (reported incident; source and historical tests inspected, not independently executed).** [Conductor OSS #1938](https://github.com/conductor-oss/conductor/issues/1938), 2026-12-03, reports PostgreSQL 18 with Conductor 3.34.8 and the postgres execution lock: A holds, B fails to acquire but releases, C acquires while A remains active. The overlapping workflow write is a reported consequence, not independently observed here. Inspected current main [WorkflowSweeper](https://github.com/conductor-oss/conductor/blob/d0e79baf7e3da4ccc3a2a80aaaac88ad4f634187/core/src/main/java/com/netflix/conductor/core/reconciliation/WorkflowSweeper.java#L85-L117) (early return, unconditional finally) and [PostgresLockDAO](https://github.com/conductor-oss/conductor/blob/d0e79baf7e3da4ccc3a2a80aaaac88ad4f634187/postgres-persistence/src/main/java/com/netflix/conductor/postgres/dao/PostgresLockDAO.java#L47-L129) (thread-local hold missing, delete by lock ID alone). The merged historical [#1088](https://github.com/conductor-oss/conductor/pull/1088) at [74f65bfb](https://github.com/conductor-oss/conductor/commit/74f65bfb5944aae373c01026432b2a4d24c3a5b0) adds reentrancy/expiry tests but retains the missing-hold deletion branch; tested stale-hold behavior is not the failed-acquisition case. [Discussion](https://github.com/conductor-oss/conductor/issues/1938#issuecomment-7418464409) proposes guarding both caller and DAO; no matching repair PR or released repair established in this review. Redis behavior is a reported contrasting control, not audited here.

**Owner and alternatives.** Runtime [architecture foundation](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/architecture-foundation.md) defines private typed execution generations/fences rather than a universal lease. Its [capacity plan](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/capacity-admission-delivery-plan.md) places reclaim at the capacity owner; [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) retains feature-owned receipts and fences. Reuse exact owner/generation conditional release and mutation (U9/N9/C3: fit to existing ownership, strong exclusion if enforced at storage, small test refinement); narrower initial single owner without automatic failover (U8/N8/C2: simpler operational scope, lower availability, still requires safe failed admission and restart). No new global lock. Actual Runtime [#273](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) at b0f235b20de215a236a09c5fad1c156c5be9314d adds a research-only cross-boot claim/proof rejection; it explicitly is not M08 or a release/reclaim proof.

**Two self-critique passes / smallest falsifier.** Diagnosis: local thread reentrancy solves a different problem; a caller guard alone does not protect every release path or expired predecessor, and a lock row is not proof of physical containment. Necessity: keep existing owners and selected profile, do not copy a generic DAO or add a new distributed lock. In the actual supported owner store hold A, fail B's claim and invoke its normal cleanup, then attempt C; A retains its receipt/authority, C cannot act until an authorized release or qualified fenced reclaim. After genuine replacement, delayed A release/mutation cannot affect C; verify independent unrelated work can proceed. Prerequisites: selected owner store/lease clock and real cleanup entrypoint; narrower profile excludes automatic takeover, not stale cleanup. No implementation size claimed for an existing acceptance refinement.

### Catalog 27 — draining read reachability is not the new write topology

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: open targeted qualification question, P1 before enabling managed partition topology changes; P0 if promised accepted backlog recovery depends on it. Late-change exposure: durable routing/partition ownership and migration/drain semantics.

**Evidence (reported unit result; source and proposed tests inspected).** [Temporal #13373](https://github.com/temporalio/temporal/issues/13373), 2026-11-29, reports a unit-level published-read-range failure when enabling managed scaling during a decrease: configured writes 2, reads 4, managed target 1, published read 2/write 1. [Pinned client design](https://github.com/temporalio/temporal/blob/2babb62c2c4bf358775eee17ebdeda554f0990e8/client/matching/README.md#L68-L72) requires shrinking writes before reads drain. [Current main scaler](https://github.com/temporalio/temporal/blob/c973d3f23eacddea94d872aad63335fc4008d59c/service/matching/scale_manager.go#L218-L278) seeds backlog from target and write count only. [Open PR #13379](https://github.com/temporalio/temporal/pull/13379), head [945cd91a](https://github.com/temporalio/temporal/commit/945cd91aac7e53f40316b69b2c1d5efdb244184b), four-file patch inspected: non-shadow activation waits while read > write; unit test checks no new persisted/published state until counts converge; integration fixture polls/drains four partitions before enabling target. Tests inspected, not run; no fixed release established. A participant's [discussion](https://github.com/temporalio/temporal/issues/13373#issuecomment-7257571391) confirms published counts, not a cluster data-loss result.

**Owner and alternatives.** Accepted [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) requires exact-profile qualification and fenced drain/handoff; [eventing](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) retains owner-local receipt and ordering semantics. Prefer unchanged fixed supported topology until a real scaling need and qualification (U9/N9/C2 within fixed scope; no migration algorithm, limited elasticity). If managed change is selected, use engine-native supported drain/transition with observable retained backlog and owner reconciliation (U8/N8/C4: fit conditional on exact engine/config, independent progress and extra transition cases). No custom scheduler or repartition ledger. Production/test LOC and days unknown until actual engine version and supported configuration are selected; no new owner decision here.

**Two self-critique passes / smallest falsifier.** Diagnosis: omitted partitions may still forward tasks while loaded; the report proves a published range, not permanent task loss. Separate read/write config reads are not atomic; waiting on unequal counts may defer legitimate configurations indefinitely. Necessity: do not enable a feature merely to fix it; fixed topology is sufficient if it meets the declared envelope. For a future managed profile preload independently identifiable work on four partitions, stop writes to two, attempt managed activation while they have backlog, restart the owner and lose a configuration response; assert retained work remains reachable and is reconciled under original intent, no premature success claim or duplicate logical admission; verify drain, eventual supported shrink and an explicit unresolved outcome if evidence is missing. Prerequisites: selected Temporal server/SDK, deployment profile, supported scaling config and owner receipts. Actual Orchestrator [#159](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159/files) at 2935ddeaf8d769cf327390aeaad0c939cc455d2a adds a TEST publication process killed after PostgreSQL commit, then restart/tombstone checks; valuable lost-reply evidence, not Matching partition qualification.

### Catalog 47 / MR-17, E4/C2 — safe lock refusal must retain successor progress

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for existing process ownership; P1, P0 before promising bounded recovery of admitted work. Late exposure: durable continuation identity, wake/receipt transaction boundary, independent recovery capacity.

**Evidence, 2026-12-07.** [Conductor OSS #1132](https://github.com/conductor-oss/conductor/issues/1132) (May 25, 3.21.23, FORK_JOIN_DYNAMIC) reports completed HTTP task with its successor never scheduled; manual pause/restart resumes progress. Lock-contention cause is a contributor hypothesis, not a controlled reproduction of that deployment. [Open #1133](https://github.com/conductor-oss/conductor/pull/1133/files), [head 50139cc2](https://github.com/conductor-oss/conductor/commit/50139cc267b43c0891c198068fccab7cce4964a5), both patches inspected: requeues expedited DECIDER_QUEUE on failed acquisition in decide(String), catches push failure; mocked test asserts push and no owner release or workflow read. [Discussion](https://github.com/conductor-oss/conductor/issues/1132#issuecomment-4560621706) and PR review flag sibling decideWithLock, which the patch does not change. Important counterevidence: [current OSS main d837cfe3, WorkflowExecutorOps L1746–1791](https://github.com/conductor-oss/conductor/blob/d837cfe39ca5163fca6d432f8e9f84ec59c60d75/core/src/main/java/com/netflix/conductor/core/execution/WorkflowExecutorOps.java#L1746-L1791) already requeues decide(String) with a minimum 100ms delay; sibling still returns null on contention. Current behavior differs from the old proposal; no causal proof of remaining indefinite stall or released repair, no enterprise source inspection. This is distinct from the preceding lock-release finding (progress versus exclusion).

**Critique 1:** requeue is useful but an attempted queue push is not a durable successor obligation; current delayed retry is counterevidence to a universal immediate-hot-loop or lost-wake claim. A caller might already retain a reconciliation obligation; the mocked test neither runs a competing owner nor simulates push failure, restart or durable progress. **Critique 2 / owner fit:** [accepted Eventing](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) and [open OD-005 L54–99](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L99) preserve authoritative process state, durable receipt and existing wake/reconciliation primitives. A: unchanged owner boundaries with durable pending continuation and bounded retries/reconciliation (U9/N9/C3: direct fit, conditional on durable obligation and recovery capacity, modest fixture). B: for a narrow initial process use owner-local periodic reconciliation of retained pending state instead of prompt wake on every collision (U8/N8/C2: simpler; slower latency, must meet declared bound). No global lock, queue or retry engine. Smallest falsifier: A owns process, commit predecessor completion while A has an older snapshot; B cannot acquire, lose notification and restart. Verify one logical successor under current owner, no repetition of predecessor effect, no foreign release, no hot loop and independent eligible work advances. Negative control: revoked successor settles without launch. Prerequisites: chosen process, receipt/continuation store, retry horizon and finite-fairness assumptions. Runtime [#273 at b0f235b](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) proves neither wake recovery nor real egress; Orchestrator [#159 at 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159/files) is a private TEST publication lost-reply witness, not this process. No independent tests or owner implementation sizing.

### E4/C2 — composed execution cannot silently replace the admitted deadline

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove selected deadline and lifecycle boundaries; defer optional generic multi-agent compiler. P1 for premature failure of admitted work; potential P0 only if an incorrect timeout triggers a repeated consequential effect. Late exposure: durable operation deadline, hierarchical ownership and public meaning of timeout.

**Report and inspected repair, 2026-12-07.** [Conductor OSS #1956](https://github.com/conductor-oss/conductor/issues/1956) reports a customer SWARM sub-workflow timeout at 60 seconds despite agent timeout_seconds=300; the illustrative 75-second tool script is explicitly predicted, not executed. [Base 1ca4470b, createWorkflow L1263–1273](https://github.com/conductor-oss/conductor/blob/1ca4470b5bb061c56936368a9b63e09c45f4c6f7/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentCompiler.java#L1263-L1273) initializes 60s and null policy; [applyTimeout L2008–2017](https://github.com/conductor-oss/conductor/blob/1ca4470b5bb061c56936368a9b63e09c45f4c6f7/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentCompiler.java#L2008-L2017) replaces with agent/compiler timeout or clears it. [PR #1957](https://github.com/conductor-oss/conductor/pull/1957), head 713ece7fc216bb4167c40dffabe56aed726d7d34, merged Dec 7 at [56dd3ff1](https://github.com/conductor-oss/conductor/commit/56dd3ff15ae24d669d140a427781ce3c69394afc); both changed-file patches inspected: copies parent timeout and applies helper in two wrapper builders; nested-swarm compile-time tests assert every collected definition has 300s/TIME_OUT_WF or zero when unset. [Current main 8552110d L1750–1920](https://github.com/conductor-oss/conductor/blob/8552110d833e9bb04c8922e12afdd424b1a6644d/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/MultiAgentCompiler.java#L1750-L1920) contains the fix. No first fixed release established; upstream review submissions had no substantive text returned.

**Diagnosis challenge.** Equal 300s fixtures cannot establish distinct parent/child budgets or remaining time across retry/restart; a parent deadline may legitimately be shorter than a child request. No server execution or provider cleanup proved by compiler tests. The repair author explicitly reports remaining compiler paths; current [guardrail wrapper L2090–2120](https://github.com/conductor-oss/conductor/blob/8552110d833e9bb04c8922e12afdd424b1a6644d/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/MultiAgentCompiler.java#L2090-L2120) still constructs a default workflow without the helper in that wrapper, and [simple return L300–320](https://github.com/conductor-oss/conductor/blob/8552110d833e9bb04c8922e12afdd424b1a6644d/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentCompiler.java#L300-L320) skips the helper locally. These are source leads, not additional demonstrated customer incidents; outer callers may override. Setting timeout zero is not a recommendation for unbounded resource ownership.

**Necessity challenge.** [Accepted Eventing L543–555](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L543-L555) retains one retry budget and end-to-end deadline across logical RPC hops; [OD-005 L54–99](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L99) retains feature-owned process management rather than a generic workflow compiler. [Runtime F02/F04/F06/F17 and section 5.2](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L210-L280) distinguish technical lifecycle, unknown outcome, resource bounds and consumer policy. A: existing owner defines admitted deadline, propagates remaining budget at actual selected nested operation boundaries and separately reconciles physical stop (U9/N8/C3: direct fit, conditional on clocks and adapter behavior). B: bounded feature-owned sequential processes with explicit per-operation timeout and no general recursive swarm compiler (U9/N9/C2: narrower functionality, simpler ownership); prefer B unless real nested composition is selected. No new deadline service or field proposed. Smallest falsifier: synthetic parent deadline 300s, child allowed 100s, completes after 75s; wrapper must not impose undeclared 60s. Reverse case parent has 30s remaining while child asks for 100s; delay/restart must not renew parent's budget, no new effects after authority cutoff, timeout does not itself release custody; independent eligible task advances. Use injected clocks where adequate and one actual selected adapter lifecycle witness. Prerequisites: actual admitted parent/child profile, existing deadline semantics, clock and cancellation boundary. Actual Orchestrator [#159 at 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) private TEST publication receipt patch does not qualify deadline propagation. No upstream tests independently executed.

### Catalog 25, E1/E2/D5 — restore must preserve routing identity, not merely readable bytes

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question needing targeted research for owner-selected disaster recovery; Restate is reference infrastructure, not selected dependency. Potential P0 if a restored system accepts an already completed external operation as new. Late exposure: durable deduplication lookup identity and recovery/deployment topology.

**Report/source and counterevidence, 2026-12-07.** [Restate #6166](https://github.com/restatedev/restate/issues/6166) describes hypothetical rebuild after loss of metadata store: routing flags are fixed on provisioning and change idempotent invocation partition selection. No observed duplicate effect supplied; discussion returned only an automated prompt. Current [main b699aef6, metadata L38–138](https://github.com/restatedev/restate/blob/b699aef6d2705a5b7f90716358182706669ae1a4/crates/partition-store/src/snapshots/metadata.rs#L38-L138) stores cluster fingerprint, partition range and optional storage/partition compatibility, not an explicit cluster-feature set; [NodesConfiguration L158–203](https://github.com/restatedev/restate/blob/b699aef6d2705a5b7f90716358182706669ae1a4/crates/types/src/nodes_config.rs#L158-L203) documents that changing these flags can re-shard idempotent invocations. This is source corroboration of a metadata distinction; invocation routing end-to-end not traced here. The linked [open salvage PR #5580](https://github.com/restatedev/restate/pull/5580), [head 8a0a8ab6](https://github.com/restatedev/restate/tree/8a0a8ab6fd8c3bff978b3957482fd319e9ee00a7), is not a fix for #6166: [recover L327–339](https://github.com/restatedev/restate/blob/8a0a8ab6fd8c3bff978b3957482fd319e9ee00a7/tools/restate-doctor/src/commands/recover/mod.rs#L327-L339) requires explicit controlled-idempotent-sharding if source config missing, [builds feature set from that flag or surviving nodes](https://github.com/restatedev/restate/blob/8a0a8ab6fd8c3bff978b3957482fd319e9ee00a7/tools/restate-doctor/src/commands/recover/mod.rs#L449-L458); relevant code and test sections inspected among eleven paths. [Recovery tests](https://github.com/restatedev/restate/blob/8a0a8ab6fd8c3bff978b3957482fd319e9ee00a7/tools/restate-doctor/tests/recover.rs) include no-metadata with explicit true flag and missing partition, and ignored external metadata/multi-node S3 fixtures. No inspected test demonstrates a repeated identical idempotent effect after wrong feature selection; the no-source-config branch only reconstructs the controlled-sharding flag, not the evenly-spaced-buckets flag present at the current-main evidence pin. The candidate is based on a different earlier revision, so its feature-set compatibility with current main remains unqualified. Candidate intentionally requires acknowledgement of data loss, uses read-only source and new destination, and does not claim consistent point-in-time recovery; that is strong counterevidence to treating salvage as a silently guaranteed full restore. No direct repair or fixed release established.

**Necessity challenge.** [OD-005 L54–74](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L74) retains application command identity/receipt and reconciliation; [OD-029 L25–53](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md#L25-L53) recognizes different qualified backup profiles; [Runtime F03/F04/F13/F14](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L210-L232) distinguishes durable effects, compatibility and recovery path. A: no new owner; qualify existing selected backup/recovery procedure with exact configuration and original lookup identity before enabling writes (U8/N8/C3: applicability depends on actual supported topology and receipt retention). B: simplest initial deployment uses unchanged routing, restores matched configuration and state from the qualified profile; if identity/receipt continuity cannot be established, retain read-only recovery or explicitly unknown operations instead of automatic replay (U9/N8/C2: safer narrower availability, operator burden). Do not introduce universal snapshot format/manifest or change dedup schema without proof of a gap. Smallest falsifier: complete one synthetic effect and record receipt; backup, restore under selected supported profile with changed or missing routing metadata; reject unsafe writes or recover original result on same command, preserve independent readable state; control with intact config/receipt. If backup predates completion, do not infer exactly-once; reconcile external effects or report unknown. Prerequisites: actual owner backup/deployment contract, receipt horizon, exact selected store and fencing of old writer. [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) adds a scoped restart test design, not evidence of full disaster restore or topology migration; exact-head product qualification is not claimed here. No independent execution, product qualification or owner decision change.

### Catalog 25, E5/D4 — an unreadable suspension detail must not become execution truth

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question needing targeted research for a supported observation/read profile. P1 before durable public observation schema; reported loss of operator visibility; inability to issue control commands is not established, nor is execution failure.

**Report and source, 2026-12-08.** [Restate #6188](https://github.com/restatedev/restate/issues/6188), Dec 6, reports preview server 1.8.2-preview.1 image session-objects-protocol with explicit recovery enabled; its reproduction instructions name sessions SDK 0.12.0 or 0.13.0, not a separately verified installed SDK. Four observations across three session objects: SQL SELECT * fails on suspended invocation; individual-column isolation identifies suspended_waiting_future_json, with ordinary SDK sleep and resumed/completed invocation as positive controls. Issue discussion contains only bot prompt; no fix PR or fixed release located. At current main [94daeebe](https://github.com/restatedev/restate/tree/94daeebeeb177efa38200112d33b4225f09bb6d5), [local row L238–247](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/storage-query-datafusion/src/invocation_status/row.rs#L238-L247) and [distributed row L209–215](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/distributed-datafusion/src/tables/invocation_status/row.rs#L209-L215) propagate a fallible awaiting_on conversion when the diagnostic future column is requested. [Conversion L4782–4791](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/storage-api/src/protobuf_types.rs#L4782-L4791) reconstructs an unresolved future and maps conversion errors to invalid data awaiting_on. The [suspend lifecycle L65–151](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/worker/src/partition/state_machine/lifecycle/suspend.rs#L65-L151) separately resolves notifications or persists suspended metadata/future; this observation path is not the execution authority.

**Critique 1.** The source establishes a plausible error propagation boundary, not which future shape or bytes caused this preview failure, nor that current main still reproduces it. Reporter explicitly observes completion, counterevidence to claiming lost execution. Projection-dependent refusal can be intentional and correct for malformed required evidence; replacing errors with fabricated empty/terminal status would be worse. No candidate fix or regression test for this exact SQL/session scenario inspected; no independent execution. Do not score experimental preview as a GA failure.

**Necessity challenge.** Current Orchestrator [Execution Observation dossier](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/domain/contexts/execution-observation/README.md#invariants-and-business-rules) separates evidence from Run/Work authority and explicitly preserves gaps. Its scoped sandbox admission is not broad status/search qualification. Accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) isolates poison input and treats owner state as authoritative. A: existing read owners preserve authorized core status when separately representable, expose optional diagnostic unavailability without disclosing raw data, and retain an explicit gap where the selected contract permits (U8/N8/C3: matches ownership, exact representation and supported query behavior unproven). B: simplest initial profile refuses only affected unsupported detail/query, retains the existing narrow authorized owner-local status read and no advanced future-tree projection (U9/N8/C1: smaller contract, less diagnostic richness). For required authority or integrity fields fail closed; do not blanket catch corrupt rows or silently omit records. No new projection engine, status mirror, schema field or diagnostic service proposed. Late cost: published list/snapshot semantics, persisted evidence schema and compatibility rules. Prerequisites: supported diagnostic shape, scoped read contract, known authority boundary, explicit partial/error semantics. Smallest falsifier: in a disposable selected profile, A has one unreadable optional suspension detail, B is an independent eligible Run. Authorized core read either returns truthful A state with explicit unavailable detail or a scoped refusal with separate authoritative read; B remains observable and progresses, A resumes after its real notification, and the read error causes no synthetic completion, retry or mutation. Unauthorized reads and malformed required authority fields refuse. Positive control: intact diagnostic renders normally. Actual [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) three-file private OD-043 TEST patch checks lost publication reply with a killed process and independent receipt lookup, not malformed observation data; no product qualification extrapolated. No implementation estimates until supported query/adapter is selected.


### Catalog 25, C2/C4/D4 — observe shared budget pressure without confusing visibility with containment (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove under existing capacity/control contracts for the selected placement. P1 before freezing failure-domain topology and shared resource reservations, potential P0 only where the offered profile promises independent control/recovery progress.

**Report, source, patch and diagnosis challenge.** [Restate #5789](https://github.com/restatedev/restate/issues/5789) reports a stalled partition leader exhausting a node's shuffle budget and stopping cross-partition messaging on that node. Incident version and duration not established; not independent reproduction. At [current main 94daeebe, IngestionClient L47–99, L149–165](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/ingestion-client/src/client.rs#L47-L165), clones share one semaphore and each send waits for budget before passing a permit to its partition session. Separate client instances provide some containment; no universal cluster-wide stall follows. [Merged #6103](https://github.com/restatedev/restate/pull/6103/files), merged 2026-12-07, [head 067dc3c7](https://github.com/restatedev/restate/tree/067dc3c7b2cff66756df38fc081adf0e2070737e): inspected five of 21 patches (client, session, metric definitions, worker call site, release note). Crucially the actual diff, unlike PR summary, adds waiter gauge and cumulative wait milliseconds counter (updated on wait end/drop), per-partition budget-in-use gauge and acknowledgement/RPC counters; it does not add the described wait histogram or change the shared semaphore policy. BudgetPermit tracks permit lifetime by drop; this is visibility, not new reservation or delivery guarantee. [Unreleased note](https://github.com/restatedev/restate/blob/067dc3c7b2cff66756df38fc081adf0e2070737e/release-notes/unreleased/5789-ingestion-client-metrics.md) explicitly says behavior unchanged. No exact released repair or independent execution; [existing client tests L530–630](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/ingestion-client/src/client.rs#L530-L630) inspected: healthy four-partition dispatch and single-partition sequential batch acknowledgement, not shared-budget saturation or a new independent-partition progress regression. Bounded shared backpressure is valuable and intentional; do not misclassify every finite wait or pressure signal as deadlock.

**Necessity challenge.** Current [Runtime F07](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-greenfield-foundation-plan.md) and [C0–C3](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md) already assign separate bounded control budget and finite fairness assumptions, explicit admission reasons and diagnostic cardinality. A: reuse existing owner-local budgets; protect promised cancel/reclaim/settle progress through all actually shared resources, instrument bounded waiter/occupancy/ack progress at existing boundary (U9/N8/C3: direct fit, real storage/broker/worker shared-path proof still needed). B: initial restricted placement with bounded shared queue and truthful refusal/timeout, no cross-partition fairness or independent data-plane progress claim beyond measured profile; retain control budget (U9/N8/C2: smaller topology, less availability). Separate per-destination lanes only if actual failure-domain witness requires them; no new allocator, message bus, metric service or mandatory gate. Late exposure: placement and queue ownership, reservation unit, control-path topology and cross-tenant availability promises. Prerequisites: selected deployment profile, actual shared-resource inventory, documented eligibility/bounds. Falsifier: in disposable fixture stall A's downstream acceptance until data budget is exhausted, submit B on independent eligible scope and cancel/reclaim/settle an admitted operation; verify bounded data admission and no synthetic success, promised control progress and any explicitly offered B progress despite A, correct waiter/occupancy/readback, then restore A and reconcile without duplicating receipts. If the profile explicitly allows B data waiting, verify truthful bounded wait/refusal rather than claim isolation. [Actual Runtime #273 patch](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) checks cross-boot dispatch claim refusal and boot-bound local proof; it neither opens egress nor proves saturation/control progress. No production/test LOC or days estimate until owner C0 inventory identifies the affected shared path. Two self-critique passes; independent review and selected product qualification outstanding.

### Catalog 25, C2/C4/D1/D4 — ordinary admission refusal is not by itself a liveness or readiness verdict (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for existing bounded control direction; open deployment-specific readiness policy. P1 before freezing placement and admission/probe topology; potential P0 only for an offered availability/recovery guarantee.

**Report, source and diagnosis challenge.** [Restate #6203](https://github.com/restatedev/restate/issues/6203) reports v1.8.1 with configured (non-default) ingress/admin concurrency limit: a healthy busy node answers the legacy probes with 429. Endpoint removal and redistributed pressure are the reporter's inferred Kubernetes consequences, not a reproduced multi-node outage; the report explicitly distinguishes readiness from liveness. Tagged v1.8.1 (20efb1b83a39b8227451e531c366e067588ae9ee) [ingress stack](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/crates/ingress-http/src/server.rs#L239-L244) and [admin stack](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/crates/admin/src/service.rs#L214-L221) inspected. Current [main 94daeebe ingress](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/ingress-http/src/server.rs#L263-L268), [admin](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/admin/src/service.rs#L249-L255), [Helm readiness](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/charts/restate-helm/templates/statefulset.yaml#L94-L99), [Service](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/charts/restate-helm/templates/service.yaml) and [local helper](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/local-cluster-runner/src/node/mod.rs#L752-L771) show the ordinary service limits and legacy probe paths/2xx predicate; only the headless service in the inspected template publishes not-ready addresses. [Merged #5834, head 47473955](https://github.com/restatedev/restate/pull/5834/files) both files inspected: new node-port live and ready endpoints, readiness tests invoke report_readiness directly for Unknown/StartingUp/Alive/ShuttingDown; no saturation-through-network or Helm deployment test in the patch. [Current node endpoints](https://github.com/restatedev/restate/blob/94daeebeeb177efa38200112d33b4225f09bb6d5/crates/node/src/network_server/service.rs#L110-L119) derive readiness from node status, not a successful data request. This is a useful alternative but does not prove all advertised roles or the caller's specific operation can make progress. The chart has not switched in this snapshot; operator path remains report-only here, first released repair not verified. No independent execution; do not infer that every 429 is an erroneous readiness decision or that a separate socket guarantees resource independence.

**Necessity challenge.** Current [Runtime C0–C3 control, time and recovery](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#control-time-and-recovery) requires independent bounded authenticated control budget, truthful refusal and reconciliation. A: use existing deployment/supervision owner and bounded health/control path; distinguish process liveness, actual role readiness and new-work admission, and do not turn ordinary capacity refusal into lost authority/restart (U9/N8/C3: direct fit; actual selected topology and shared-resource witness needed). B: restricted initial topology without automatic load-based endpoint eviction or restart on admission pressure, with explicit bounded refusal and genuine-failure readiness checks (U9/N8/C1: simpler, less elastic). Intentional traffic shedding can be a valid readiness policy if the owner proves hysteresis/recovery and retained control; no universal health service, new scheduler or health protocol proposed. [Actual Orchestrator #160](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/160/files) at 8424c4f739e615d3966d15f54333d10621950bc8 adds a disposable installed Manifest read blocked on a real PostgreSQL lock and drain assertions; the test observes the same blocked query after the caller abandons the close wait, keeps both pools open, and only after releasing the lock proves completion without a stale result. It is raw load settlement, not readiness routing, physical SQL cancellation or saturation proof. Smallest falsifier: in disposable selected profile fill ordinary admission with valid work; verify bounded refusal, genuine liveness/owner readiness according to contract, no unintended restart/eviction and authenticated cancel/reconcile progress; then drain and recover new admission. Positive/negative controls: genuinely unready or shutting-down role must not receive new work, and unrelated eligible scope behaves according to promised topology. Late exposure: ingress/health/control routing and deployment policy, not the choice of probe library. Prerequisites: selected deployment and role readiness contract, shared-resource inventory, timeout and rate bounds. No production/test LOC or days estimate until topology selected. Two self-critique passes; independent review and product qualification outstanding.

### Catalog 49 comparator, E2/E5/M5 — local publication return is not durable broker acceptance (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for existing eventing/receipt contract; AMQP itself not proposed. P1 before freezing publication and reconciliation semantics; potential P0 only for an offered durable delivery guarantee.

**Report and diagnosis challenge.** [Conductor OSS #1674](https://github.com/conductor-oss/conductor/issues/1674) is an open enhancement report, not an observed data-loss count. [Epic #1677](https://github.com/conductor-oss/conductor/issues/1677) records this work as open, gated on user interest; the [contributor discussion](https://github.com/conductor-oss/conductor/issues/1674#issuecomment-7473751520) describes opt-in publisher confirms, unroutable detection and bounded waiting; contributor explicitly had not started work. Exact main [bd3d42cb](https://github.com/conductor-oss/conductor/commit/bd3d42cb60a1a095ddab83c68a61c680f79c686b), [AMQP publish L326–410](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/amqp/src/main/java/com/netflix/conductor/contribs/queue/amqp/AMQPObservableQueue.java#L326-L410) calls four-argument basicPublish and logs success then breaks, with configured retry on thrown exceptions, no explicit confirm or mandatory return in that path. Queue mode declares a queue and uses default exchange; exchange mode declares exchange and uses configured routing key. [Connection source](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/amqp/src/main/java/com/netflix/conductor/contribs/queue/amqp/AMQPConnection.java) inspected, no confirm selection found. [Event.execute L84–112](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/core/src/main/java/com/netflix/conductor/core/execution/tasks/Event.java#L84-L112) calls publish then marks non-async task completed; thrown exceptions fail it. Counterevidence: successful queue declaration and working route, client exceptions and async completion are distinct; local return alone cannot establish broker acceptance or routing. No independent broker failure or lost message observed; intended best-effort mode may be legitimate. Related merged [#1709](https://github.com/conductor-oss/conductor/pull/1709/files), [head ec616c79](https://github.com/conductor-oss/conductor/commit/ec616c79a4b2885a3d0dcefcafc8b47dc5c12a46): all four changed-file patches inspected; cancellation/UUID handling and real-broker happy-path test additions (RabbitMQ 3.13; integration tag excluded from default test task), not a fix of producer confirms. Epic #1677 reports that cancellation repair shipped in 3.34.9; package/release bytes not independently checked. Current [AMQP integration tests](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/amqp/src/test/java/com/netflix/conductor/contribs/queue/amqp/AMQPObservableQueueIntegrationTest.java) assert publish/consume/ack return, exchange routing and a non-throwing UUID-receipt cancellation simulation (not actual broker acknowledgement of that UUID); [mock tests](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/amqp/src/test/java/com/netflix/conductor/contribs/queue/amqp/AMQPObservableQueueTest.java#L968-L980) verify the local invocation, not an unroutable or lost-confirm failure. No independent execution or #1674-specific fix/released repair verified. Broker acceptance, delivery to consumer, and durable consumer effect are three separate facts; even confirmed broker acceptance alone does not imply exactly-once business execution.

**Necessity challenge.** Existing accepted [Orchestrator Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/eventing-and-reliability.md) uses JetStream, committed state/outbox, relay publication receipts, durable inbox/ack, bounded backoff and a durable idempotency horizon independent of broker deduplication. A: prove actual supported JetStream publication receipt at existing adapter, keep committed record pending or unknown on missing confirmation, retry/reconcile with same identity under existing policy (U9/N8/C3: direct fit, actual broker/adapter behavior and receipt recovery need proof). B: for an explicitly lossy diagnostic route only, use bounded best-effort delivery without a durable publication claim (U9/N9/C1 for that restricted non-authoritative route; not a substitute for durable commands or integration events). No second broker, AMQP adapter, generalized outbox, protocol field or new gate. Late exposure: public meaning of accepted/published/completed, event identity and outbox/inbox retention. Prerequisites: supported broker topology, adapter contract for publication acknowledgement and ambiguous result, relay retry horizon and owner idempotency. Smallest falsifier: disposable broker rejects publication, then in a separate run accepts it but its confirmation is withheld; assert no false confirmed progress, same committed event identity during retry, zero consumer effects for definitive rejection before any later accepted retry and one durable consumer business effect across duplicate deliveries after acceptance. Include a healthy accepted route and unavailable route as controls. Distinguish a duplicate broker delivery from a repeated business effect. [Runtime #273 exact head](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) checks cross-boot operation claim refusal, not relay publication; no product qualification. No incremental LOC or days estimate until owner identifies an actual adapter gap; no design change proposed. Two self-critique passes; independent review and selected-profile acceptance outstanding.

### Catalog 49 comparator, P3/M5/E5 — implicit model default can outlive provider availability (2026-12-08)

**Status: already covered/prove for existing configuration-failure direction; open question for omitted-model semantics in selected adapters. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing model-selection and durable continuation contracts, not a demonstrated financial incident.

**Evidence and diagnosis challenge.** [Conductor OSS #1958](https://github.com/conductor-oss/conductor/issues/1958) reports the obsolete Gemini fallback when a chat task lacks a model; issue open, no comments, exact deployed version or independently reproduced request not established. At [main bd3d42cb](https://github.com/conductor-oss/conductor/commit/bd3d42cb60a1a095ddab83c68a61c680f79c686b), [GeminiChatModel L146–162](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/ai/src/main/java/org/conductoross/conductor/ai/providers/gemini/GeminiChatModel.java#L146-L162) substitutes gemini-2.5-flash if model is null then calls generateContent; [GeminiVertex L98–120](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/ai/src/main/java/org/conductoross/conductor/ai/providers/gemini/GeminiVertex.java#L98-L120) passes input model to options. This establishes adapter behavior, not that every upstream task type accepts null. Official [Google model lifecycle](https://docs.cloud.google.com/gemini/platform/models/model-versions), consulted 2026-12-08, lists October 20, 2026 retirement of gemini-2.5-flash in the documented cloud offering; do not extend this to every Gemini API account or infer actual charge/response for the reporter. Related merged [#1787](https://github.com/conductor-oss/conductor/pull/1787/files), exact head 04ffb157cb7c2d9a5b3e5b315d0975e4ede7495f, both patches inspected: GoogleADKNormalizer default changes to gemini-3.8-flash and unit test expects the new normalizer default. It is not a repair of the direct chat fallback. Related merged [#1916](https://github.com/conductor-oss/conductor/pull/1916/files), head f2f3231812fa889f83870f4bf4b864b80f7c9bc6, relevant workflow/TestModels/GeminiVertexTest patches inspected: model override from environment is a useful test configuration mechanism, not runtime resolution. [Current tests L178–259](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/ai/src/test/java/org/conductoross/conductor/ai/providers/gemini/GeminiVertexTest.java#L178-L259) explicitly set model using envOrDefault with the old fallback; these are not a null-model regression. No #1958-specific fix or released repair established. Counterevidence: explicitly configured valid models avoid the null fallback; a centrally maintained default can be legitimate for newly authorized work. A vendor model retirement does not by itself establish loss, retry loop or silent substitution of an explicitly requested model.

**Necessity challenge.** [Orchestrator runtime boundary L72–97](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/runtime-boundary.md#L72-L97) separates product selection policy and AR technical translation; [OD-004 L57–85](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#L57-L85) already proposes typed model-unavailable/configuration-invalid evidence, whether work provably did not start, and current-binding re-verification; exact vocabulary remains open. A: use these owners to resolve effective provider/model for supported new attempts from current capability evidence and preserve truthful unavailability on dispatch/retry (U9/N8/C3: direct fit, binding and adapter acceptance need proof). B: smallest/no-new-default profile, require explicit model where applicable and reject omission or unavailable configuration without silent substitution (U9/N9/C1 for narrow semantics, not guaranteed provider uptime). C: owner-configured supported default only for newly authorized work; retain effective choice under existing operation/configuration evidence, explicitly re-admit a changed choice rather than mutate an existing attempt (U8/N8/C3: convenient but inventory freshness and replay compatibility must be proved). No provider catalog service, migration subsystem, universal model requirement for non-model adapters, new protocol field or automatic alternate-provider authorization proposed. Late exposure: persisted execution-configuration identity, replay/recovery and public failure semantics. Prerequisites: named selection owner, actual adapter/model support, current configuration evidence and accepted retry rules; incremental LOC/days unknown until a concrete owner gap is established.

**Smallest falsifier:** disposable synthetic provider with model M initially supported, then retire M between accepted intent and dispatch or before retry. Exercise explicit M, omitted model and explicitly configured available N. Assert truthful unavailable/pre-start classification when provable, no unexpected substitution under the original attempt or extra debit/provider invocation, and successful authorized N control. If a default is offered, capture the actual effective selection and require current authorized re-admission for any changed model; if not offered, omission rejects before provider work. Unknown effect must not be treated as pre-start. No assertion that Gemini is a selected Agent Teams provider. Two self-critique passes; no independent upstream execution, owner decision or product qualification.

### Catalog 47 comparator, D4/C2/E5 — unsupported telemetry must not suppress supported observations (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for observation freshness and independent capacity evidence; not a new backend requirement. P1 before freezing an operator/automation observation contract, P2 for a reversible collector-only repair. No demonstrated execution loss; a P0 consequence would require a separate control path incorrectly interpreting missing telemetry as available capacity. Late exposure: published meaning of absent/zero/stale measurements and consumer admission behavior.

**Evidence and diagnosis challenge.** [Conductor OSS #1944](https://github.com/conductor-oss/conductor/issues/1944) (December 4, open) reports absent scheduled metrics for Cassandra; no measured outage duration or specific deployed version established. At [main bd3d42cb](https://github.com/conductor-oss/conductor/commit/bd3d42cb60a1a095ddab83c68a61c680f79c686b), [CassandraExecutionDAO L592–610](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/dao/CassandraExecutionDAO.java#L592-L610) explicitly throws for both pending workflow and in-progress task counts; [facade L261–263](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/core/src/main/java/com/netflix/conductor/core/dal/ExecutionDAOFacade.java#L261-L263) and [L550–552](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/core/src/main/java/com/netflix/conductor/core/dal/ExecutionDAOFacade.java#L550-L552) simply delegate. [WorkflowMonitor L76–121](https://github.com/conductor-oss/conductor/blob/bd3d42cb60a1a095ddab83c68a61c680f79c686b/core/src/main/java/com/netflix/conductor/metrics/WorkflowMonitor.java#L76-L121) has one outer catch, queries both task metrics before recording queue depth, and decrements its refresh counter only on the successful path. Thus an unsupported count can prevent subsequent supported observations and metadata refresh progression in that cycle. Counterevidence: an empty workflow list does not hit the first failing count; a backend implementing counts avoids this exact failure, and already-exported series may remain stale rather than disappear. This is not evidence of all monitoring being absent or an allocator failure.

The [issue discussion](https://github.com/conductor-oss/conductor/issues/1944#issuecomment-7495542666) welcomes a scoped proposal; not approval of the patch. Open [#1983](https://github.com/conductor-oss/conductor/pull/1983/files), exact [head 425871e6](https://github.com/conductor-oss/conductor/commit/425871e65c5972deb3d8f78d0d5893c3e6de0693), both changed-file patches inspected: catches UnsupportedOperationException per count, records queue depth first, skips unnecessary task count for unlimited tasks, logs once per unsupported metric type. Two mock tests verify calls to the DAO/queue continue, not actual emitted gauge samples, staleness or alert behavior. Queue-size failures, other exceptions and stale previously exported values are not addressed by this narrow repair. It does not implement Cassandra counts; no release or independent test execution verified. Returning zero as suggested in the original issue would conceal an unsupported observation.

**Necessity challenge.** At [Runtime main 2a965b39, capacity admission L212–233](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#L212-L233), capacity telemetry, freshness, lifecycle and owner-controlled diagnostics are distinct. A: reuse those owners, collect supported observations independently and expose unavailable/stale evidence without manufacturing a zero; admission and cancellation remain governed by authoritative capacity state (U9/N8/C3: fits existing boundaries, real observation and control-path witnesses needed). B: narrow first deployment profile with only supported metrics, omit unsupported optional diagnostics explicitly (U9/N8/C1: simple and adequate for this limited promise; does not provide full diagnostic breadth). No Cassandra adoption, metrics engine, mandatory gate, additional state store or new owner; no generic per-element catch requirement for atomic snapshots. Prerequisites: actual selected metric/exporter semantics and authoritative allocator evidence; incremental P/T LOC and days unknown until owner identifies a gap. **Smallest falsifier:** synthetic collector A reports unsupported count, independent B reports queue depth, then A recovers; inspect exported values and freshness (including a prior valid A sample), assert B continues, A is neither presented as fresh zero nor used as admission authority, and a healthy control reports both. Preserve coherent snapshots where a consumer requires them instead of combining inconsistent samples. Runtime #273 [exact head b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four actual patches inspected: cross-boot claim and local proof binding, not metric publication or admission under missing observation. No product qualification. Two self-critique passes; independent review pending.

### Catalog 25, M5/D4/E5 — advertised machine output is a command-specific contract (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for the selected machine-consumed administration commands; defer universal CLI renderer. P1 before freezing the local Host public automation contract, P2 for individual optional commands. Late exposure: output/error format and consumer compatibility; not evidence of execution loss.

**Evidence / diagnosis challenge.** [Restate #6189](https://github.com/restatedev/restate/issues/6189), December 7, reports macOS restatectl 1.8.1, single-node default deployment: nodes list returns a human table with exit 0 under advertised global JSON mode; connection failure returns no JSON stdout and nonzero exit. The [release tag](https://github.com/restatedev/restate/releases/tag/v1.8.1) resolves to [20efb1b8](https://github.com/restatedev/restate/commit/20efb1b83a39b8227451e531c366e067588ae9ee); [tagged list implementation](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/tools/restatectl/src/commands/node/list_nodes.rs#L68-L138) renders a table. At [current main 5272f2c3](https://github.com/restatedev/restate/tree/5272f2c383abf373b224135bb1fa64c5a6af58c7), [context L183–202](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/cli-util/src/context.rs#L183-L202) binds JSON and noninteractive mode; [nodes list L46–145](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/tools/restatectl/src/commands/node/list_nodes.rs#L46-L145) still renders the successful table and returns Ok; on missing metadata with some contacted nodes it calls [the partial table renderer L148–209](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/tools/restatectl/src/commands/node/list_nodes.rs#L148-L209) before returning a typed error. The exact no-contact failure stdout/stderr remains a release-binary report. Counterevidence: [status L256–282](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/tools/restatectl/src/commands/status.rs#L256-L282) actually selects JSON on success; this is not a claim that every current command ignores the flag. The [issue comment](https://github.com/restatedev/restate/issues/6189#issuecomment-7488003624) offers to repair the error half, not a maintainer acceptance. The [current status test](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/tools/restatectl/src/main.rs#L64-L119) exercises success with extra output, not JSON failure. Error rendering through the entire dependency stack and actual released bytes not independently audited.

All three changed-file patches in related open [#6112](https://github.com/restatedev/restate/pull/6112/files) at [82f5f017](https://github.com/restatedev/restate/commit/82f5f0174c5e60df2cc635a179dceb5eef1b0653) inspected: adds JSON reports to two partition-store administrative commands and keeps confirmation for real changes, removes it for dry-run; no test file or common error-path repair added. In the batch command report is accumulated and printed at the end, not a durable receipt for each action; a later failure needs independent owner evidence. No actual deletion, production access or upstream tests performed. This related patch does not repair nodes list; no #6189-specific released correction established.

**Necessity challenge.** [Accepted Orchestrator local Host lifecycle L323–348](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/local-host-lifecycle.md#L323-L348) explicitly requires machine-readable status, bounded waits and typed degraded states, while exact command names remain open. A: retain existing typed admin client and its outcome semantics; selected machine CLI commands serialize the declared result/error independently of human presentation (U9/N8/C2: narrow existing owner and real consumer test required). B: expose only the supported typed SDK/admin API to automation initially, human CLI commands without a machine-output promise (U9/N9/C1: smaller compatible surface; cannot satisfy a promised machine CLI command). Do not advertise unsupported format or interpret parse failure/empty output as no work; no generic JSON envelope for all tools, new gate or second authority. No assumption that one JSON document is necessary for streaming commands. P/T LOC and days unknown until selected command/profile and existing serialization are identified.

**Smallest falsifier:** packaged selected read-only status command under machine mode, healthy target, typed degraded target, unavailable target, and incompatible client control. Validate the actual stdout/stderr and exit code against the selected documented contract, no false healthy/empty state and no automatic privileged action on parse failure. If human-only commands are supported, check machine mode is explicitly refused or not advertised. Prerequisites: selected command contract and typed owner outcomes; no mutation required. Two self-critique passes; no independent reviewer or qualification.

### Catalog 25, C2/C4/E3 — waiting for an authorized child is not proof of released physical custody (2026-12-08)

**Status: already covered / prove, future nested-execution profile only. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Question / evidence (reported, S, T, unknown).** Restate's public [#5931](https://github.com/restatedev/restate/pull/5931) describes a historical saturation failure: parents waiting for child invocations retain concurrency slots until inactivity timeout. [#6152](https://github.com/restatedev/restate/pull/6152) ([merged e57a86c9](https://github.com/restatedev/restate/commit/e57a86c92fbbd94713813d3d67dbd2b4ed61e6c7)) reports that the first eager-suspension implementation lost a one-shot request if the child blocked before its parent reported an await. [#6165](https://github.com/restatedev/restate/pull/6165) ([merged 62a7fe7c](https://github.com/restatedev/restate/commit/62a7fe7ce4c2d313d78359cdaf1c74ef332e49fc)) adds an idle threshold because short waits cause unnecessary replay. The [December 8 release test task #6213](https://github.com/restatedev/restate/issues/6213) and [maintainer testing request](https://github.com/restatedev/restate/issues/6213#issuecomment-7521672282) are test plans, not an incident reproduction or pass. [v1.8.2 notes at main 5272f2c](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/release-notes/v1.8.2.md#changed-defaults) restrict the mechanism to protocol V7+ and exclude running code, including ctx.run; handlers can opt out. Tag lookup returned no commit for v1.8.2, so no released repair is claimed.

**Diagnosis challenge.** Inspected the #6152 and #6165 patch lists and relevant invoker/scheduler changes, #5931 is historical author-report evidence only; its full patch was not audited. At current [invoker L885–959](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/invoker-impl/src/lib.rs#L885-L959), the latest SDK suspendable report, per-resource outstanding demand and timer drive suspension requests; a non-suspendable report clears the mark. [Manager L182–310](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/invoker-impl/src/state_machine_manager.rs#L182-L310) checks remaining demand and idle age. [Mock invoker tests L3137–3385](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/invoker-impl/src/lib.rs#L3137-L3385) cover a limit-key waiter preceding the await report, a non-suspendable report, notification clearing, and timer re-arm; they assert suspension requests/channel closure, not a full saturated parent/child durable replay or physical process retirement. Reported benchmarks are upstream claims, not independent measurements. A cooperative durable invocation is not an arbitrary live coding-agent process; suspension request is not permit release. The issue is not evidence of a current Restate deadlock.

**Necessity challenge / alternatives.** Runtime main [capacity plan L203–210](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#L203-L210) already separates durable parent coordination and physical occupancy; C2/C3 and future nested acceptance apply only when that profile is offered. A: retain existing capacity owner, admit child only under valid authority and real available resources, re-evaluate an outstanding blocked dependency when safe occupancy changes (U9/N8/C3: direct fit, conditional on real reclaim and tested wake ordering; no new scheduler). B: restrict initial profile to independent work or explicit refusal of unsupported nested concurrency (U9/N9/C1: small surface, cannot promise nested progress). Do not copy Restate's 200 ms or cooperative journal protocol into native process custody. Runtime [#273 exact head b0f235b2](https://github.com/agent-teams-ai/agent-runtime/commit/b0f235b20de215a236a09c5fad1c156c5be9314d) four actual test/fixture/workflow patches inspected: cross-boot claim refusal and unchanged durable claim are asserted; no real egress session or M08 oracle, no occupancy or nested-progress proof. Runtime #276 is proposed ADR-0092 text even after document merge, not authorization for automatic suspend/reclaim.

**P1 before freezing nested admission/permit ownership**, not ordinary S1–S5 scope. Late change would affect durable dependency/attempt and resource-accounting semantics if a retained logical parent were equated with occupied capacity. Smallest falsifier: one permit, accepted parent dispatches authorized child before parent becomes safely suspendable; child remains queued while physical custody is live, then progresses after truthful owner release without losing parent continuation; reverse order and a non-suspendable parent are controls, and unknown release never grants a second occupant. Verify existing policy's bounded progress under its assumptions; no arbitrary forced release. Prerequisites: actual nested profile, safe custody witness and owner budget; P/T LOC and engineer-days unknown until that slice is selected. Two self-critique passes; independent execution/review pending.

### Catalog 25, C2/C4/D4 — bounded cleanup is not a hard whole-path backlog bound (2026-12-08)

**Status: already covered / prove, C0–C3 storage/control capacity only. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Question / evidence (reported, S, T, unknown).** Restate [#5653](https://github.com/restatedev/restate/pull/5653) ([merged fa740a52](https://github.com/restatedev/restate/commit/fa740a5281e2edb487f1f0a1d4773b64dcb3f238)) introduced leader congestion accounting; [#6142](https://github.com/restatedev/restate/pull/6142) ([merged 874386c8](https://github.com/restatedev/restate/commit/874386c862dbe7efdc0f5b5af27f9d87b02833a8)) enabled a static default and removed the cleaner's previous independent in-flight window. [Release test task #6212](https://github.com/restatedev/restate/issues/6212) requests concurrent purge/new work and injected log-latency scenarios; [maintainer comment](https://github.com/restatedev/restate/issues/6212#issuecomment-7521615101) requests testing, not a passing result. [Pinned draft release notes](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/release-notes/v1.8.2.md#changed-defaults) describe 500 records, 20% latency reservation, 7% background cap, and the ignored old cleanup option. Tag/released repair not established.

**Diagnosis challenge.** Inspected #5653 and #6142 changed-file lists and relevant patches (controller, scheduler accounting, config and cleaner removal; not all ancillary lines). [Current config L14–60](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/types/src/config/self_proposer.rs#L14-L60) and [controller L103–155](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/worker/src/partition/leadership/congestion_control.rs#L103-L155) show gating before proposal, total/class counters, and a non-latency ceiling. The controller explicitly allows batch overshoot ([L25–30](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/worker/src/partition/leadership/congestion_control.rs#L25-L30)), so 500 is not a hard maximum across all admitted records; records are not bytes or CPU cost; the latency class can fill the whole budget. Reservation is not a fairness guarantee for cleanup. #5653 scheduler patch includes a classes_keep_their_share test; [current config test L285–348](https://github.com/restatedev/restate/blob/5272f2c383abf373b224135bb1fa64c5a6af58c7/crates/types/src/config/self_proposer.rs#L285-L348) tests defaults, overrides and invalid overlaps, not actual tail latency or continuous cleanup progress. The prior cleaner cap is positive counterevidence: the design was not entirely unbounded. No demonstrated loss, purge correctness defect or independent saturation result.

**Necessity challenge / alternatives.** [Runtime capacity plan L98–160](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#L98-L160) already requires separate bounded control capacity, pending count and bytes, truthful admission, durable terminal guards and journal cleanup capacity. A: keep these owner-local bounds and qualify concurrent background cleanup versus control/foreground across the existing storage adapter, including the largest admitted batch (U9/N8/C3: matches existing owner, requires real DB/queue evidence and bounded fairness assumptions). B: bounded scheduled cleanup with explicit admission backpressure and no concurrent cleanup throughput promise in an initial small profile (U8/N8/C1: simpler but cannot meet a continuous-retention objective under sustained input). No second global congestion controller, new public class enum or copied shares. Exact resource units and policy remain with the owner.

**P1 before freezing shared storage/retention and admission contracts.** Late change may require durable receipt retention and cleanup ownership changes, not necessarily a new store. Smallest falsifier: fill a disposable profile's journal with eligible and protected terminal receipts, impose a bounded slow apply/DB path, start cleanup while new accepted commands and cancellation arrive; verify published count/byte bounds including maximum batch overshoot, control progress under the declared assumptions, eligible cleanup progress under the selected profile's stated fairness assumptions (at minimum after contention subsides), and rejection of replay of retired identities. If storage fills, new admission backpressures rather than deleting protected guards. Prerequisites: C0 retention horizon, concrete adapter and queue/resource budget; LOC/days unknown pending selected profile. Two self-critique passes; independent upstream/product execution and independent review pending.


### Catalog 27, E1/E4/M5 — zero retry delay is not the same as timeout (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove for engine-independent retry outcomes; exact optional-delay semantics remain an open OD-005 contract question. P1 before publishing the scheduling port and persisting retry deadlines; late change could affect stored intent, timer semantics and old workflow replay. No new engine or retry owner.

**Evidence / diagnosis challenge (reported, S, T, unknown).** [Temporal #13010](https://github.com/temporalio/temporal/issues/13010), November 10, reports server 1.32.2 dev server via CLI 1.10.0, TypeScript SDK 1.25.0, macOS arm64, retryable activity with initial 4s, unlimited attempts and no schedule-to-close limit: absent override retries after 4s, positive 1s after 1s, explicit 0s closes with TIMEOUT. No issue discussion returned; assignee is not acceptance. [Reported source baseline 862b2db](https://github.com/temporalio/temporal/blob/862b2db4c869a27607710238c52182658220041e/service/history/workflow/retry.go#L100-L106). On [current main b20f1a9e](https://github.com/temporalio/temporal/tree/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8), [retry.go L32–112](https://github.com/temporalio/temporal/blob/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8/service/history/workflow/retry.go#L32-L112) retains a present duration pointer, [RetryActivity L7278–7313](https://github.com/temporalio/temporal/blob/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8/service/history/workflow/mutable_state_impl.go#L7278-L7313) uses it as maximum and [MakeBackoffAlgorithm](https://github.com/temporalio/temporal/blob/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8/common/backoff/retry.go#L188-L195) returns it directly. Both zero leads to TIMEOUT without expiry check. Counterevidence: genuine expiration, cancellation, max attempts and nonretryable failures have legitimate terminal routes; the [standalone activity path](https://github.com/temporalio/temporal/blob/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8/chasm/lib/activity/attempt.go#L273-L286) uses policy backoff for nonpositive overrides; common workflow retry retains its configured maximum. This is not a universal Temporal retry failure or an observed lost business command. [Current helper tests](https://github.com/temporalio/temporal/blob/b20f1a9e9ce8f3ec5a6e3689783b162b5f12e3b8/service/history/workflow/retry_test.go#L173-L316) exercise positive backoff, limits and expiry, not explicit zero override.

Open [#13013](https://github.com/temporalio/temporal/pull/13013/files), [head 5b44861b](https://github.com/temporalio/temporal/commit/5b44861bd6fa694c8e21be01e04707eb6f0f2070), all seven text patches inspected: maps zero **and negative** to no override at extraction, retains positive, exercises a mocked retry task and scheduled time, helper cases unset/positive/zero/negative, and workflow/standalone pending-state parity. The added parity case polls once, fails once, then checks pending attempt and next schedule; it does not poll the next attempt or prove restart delivery. The contributor explicitly changed their proposed semantics from immediate retry to configured policy for consistency with standalone and Go SDK; that is a contract decision, not an equivalent bug fix or accepted maintainer decision. CLA comment is not approval. Contributor-reported manual tests are not independently executed; no merged or released correction established.

**Necessity challenge.** [Accepted ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md#independence-from-the-engine) fixes native Temporal behind consumer-owned scheduling ports, with business retries, receipts and fences owned by features. [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/open-decisions/OD-005-temporal-workflow-boundary.md#decision-evidence) records 35/35 scoped spike runs, but exact retry budgets remain open; ADR-0116's earlier tested server 1.32.1/SDK 1.24.0 does not establish this specific behavior. A: reuse owned policy and adapter, distinguish absent override, supported positive override, and explicit zero/invalid delay according to the selected public contract; ensure actual scheduling and typed terminal reason match, keep stable command identity and receipt. U9/N8/C2 (narrow adapter conformance; runtime/replay evidence needed). B: restrict initial port to policy-controlled delay with no caller override, explicitly reject unsupported/invalid overrides rather than invent immediate retries. U9/N9/C1 (smaller compatible promise; cannot express an admitted custom delay). An immediate-retry policy is viable only if selected and qualified with attempt/deadline/admission bounds, not implied by zero. No new retry scheduler, automatic retry of ambiguous side effects, engine change, or general public option field is proposed. [Orchestrator #160 exact 8424c4f7](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/8424c4f739e615d3966d15f54333d10621950bc8), both patches inspected, tests raw DB work draining, not engine retries. Prerequisites: actual selected version/SDK, adapter delay contract and owner retry/receipt budget. Incremental P/T LOC and days unknown pending selected port.

**Smallest falsifier:** actual selected engine/SDK with disposable retryable no-effect activity, stable command ID, controlled first failure; exercise absent, explicit zero, positive and invalid negative as supported by the port, plus genuinely expired and nonretryable controls. Observe actual second attempt or typed refusal/terminal reason, not only pending projection; restart Worker between failure and due time. A prior committed receipt must not authorize repeated business effect; true cancellation/expiry cannot be overridden by a delay. Preserve admitted deadline and bounded attempts. Two self-critique passes; no upstream execution, independent review, or qualification.

### Catalog 27, E4/C2 — retry backpressure cannot silently expand a promised elapsed budget (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered at owner boundary/prove actual selected adapter, open exact budget semantics. P1 before committing public retry/deadline contracts; P0 for a promised hard bound on new work. Late exposure: durable deadlines, attempts and ownership of retry decisions. Not an allegation of duplicate business effects or universal Temporal workflow retry failure.

**Diagnosis challenge.** [Temporal #13625](https://github.com/temporalio/temporal/issues/13625) reports helper-level scenario (100ms initial interval, 200ms expiration, ResourceExhausted, no context deadline) and a standalone model only. [Main 81ada70a, both helpers L46–163](https://github.com/temporalio/temporal/blob/81ada70aacc1fa412287a717066dd8d4d00148b0/common/backoff/retry.go#L46-L163) compute normal policy delay, take max with separate throttle delay, check context deadline if present, then invoke the operation at the next loop entry before another policy check. [Exponential policy](https://github.com/temporalio/temporal/blob/81ada70aacc1fa412287a717066dd8d4d00148b0/common/backoff/retrypolicy.go#L128-L165) documents absolute expiration and caps its own delay. Related [#13626](https://github.com/temporalio/temporal/issues/13626) notes that [real clock](https://github.com/temporalio/temporal/blob/81ada70aacc1fa412287a717066dd8d4d00148b0/common/clock/time_source.go#L33-L42) returns time.Now().UTC() while [Retrier](https://github.com/temporalio/temporal/blob/81ada70aacc1fa412287a717066dd8d4d00148b0/common/backoff/retrypolicy.go#L228-L245) subtracts times. Go UTC strips monotonic readings. Counterevidence: context with its own appropriate deadline, nonretryable errors and exhausted attempt counts already protect some paths; helper docs explicitly describe separate throttle policy. These are common Go server helper issues, not proof that an Activity retry budget, external cost, or a particular workflow is violated. Independently executed only a tiny Go 1.23.2 linux/amd64 language/arithmetic fixture: time.Now() differs from its Round(0), UTC does not; max(80ms,800ms)>200ms. No system clock modification, Temporal package/service or actual retry executed.

**Patch challenge.** Open [#13631 head 3efd1cdb](https://github.com/temporalio/temporal/commit/3efd1cdbaf8fcb7d9401d676fc41586e69f21e4a), all three patches: carries the selected built-in exponential policy expiration, chooses conditional branch once, checks combined delay and post-wake eligibility; retains last error and leaves opaque custom policies without this extra bound. Test asserts one call, same error, zero returned result, single predicate selection for direct/conditional case, not a timer waking late or nested-branch changing under a clock step. Open [#13630 head c9b45495](https://github.com/temporalio/temporal/commit/c9b4549549c1493b49256c773c79503590d058c7), both patches: selects time.Now for concrete real clock, preserves injected clock; tests monotonic representation after construction/reset and event-time advancement, not a real wall adjustment or process restart. Both touch retrypolicy.go; their combined behavior and merge/release status are unqualified. Neither PR nor issue had substantive maintainer comments in the fetched discussion. These two reports are grouped as one elapsed-budget invariant, not separate product gaps.

**Necessity challenge.** [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) retains Temporal behind consumer-owned scheduling ports; [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/open-decisions/OD-005-temporal-workflow-boundary.md#decision-evidence) explicitly leaves exact retry budgets open and forbids repeating the same external effect independently at different layers. A — reuse feature-owned admitted deadline/receipt and engine timeout/attempt controls; verify that retry eligibility is preserved after composed waits, clock corrections and restart, using elapsed time within one process and durable deadline semantics across processes. U9/N8/C3 (existing authority, actual selected engine and restart proof needed). B — narrower no-change first profile: only offer the standard engine policy after scoped qualification, with explicit finite caller deadline/attempt limits; no optional custom composed delay or additional hard elapsed guarantee beyond demonstrated semantics. This cannot waive ADR-0116's binding clock-change and long-timer qualification for Fully Local, including its explicit engine/SDK/Node/PostgreSQL/artifact/OS tuple. U9/N8/C1 (small promise; less flexibility). No new clock service, retry scheduler, generic deadline field, or retry of an unknown external effect. P/T LOC and engineer-days unknown until selected port and actual engine/helper reachability are established. [Orchestrator #160](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/8424c4f739e615d3966d15f54333d10621950bc8) selected patch concerns raw PostgreSQL work drain and does not establish retry budget semantics.

**Smallest falsifier:** on the actual supported engine/adapter, run a harmless counted retryable operation with known stable identity and finite admitted budget, force backpressure longer than remaining allowance; no new dispatch after the defined cutoff, last error/receipt truthful. Positive control: bounded retry succeeds within allowance. For a promised across-restart bound, restart while waiting and test persisted deadline without resetting remaining budget; if wall correction is in profile, inject forward/backward offsets using the existing test clock, no host clock changes. Prerequisites: owner definition of cutoff (new attempt versus in-flight drain), engine version, applicable retry path and replay-safe receipt. Two self-critique passes; no independently executed upstream or product test, independent review pending.

### E4/C2 follow-up — compiler timeout repair now covers two previously open source leads (2026-12-09)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Update to the earlier composed-deadline finding above, not a second incident or gap ID. Already covered/prove selected existing owner boundary; P1 before nested deadlines are promised. Late exposure remains durable deadline semantics and hierarchy, not a need for a generic compiler.

**Evidence and first critique:** [Conductor OSS #1979](https://github.com/conductor-oss/conductor/pull/1979/files), head [0ddedd71](https://github.com/conductor-oss/conductor/commit/0ddedd716d93c4d67faed3de34ddbaa472be901c), merged at current [27989da4](https://github.com/conductor-oss/conductor/commit/27989da47c041249ee5fbf83799ba46b9865f1f8). All three patches inspected. The earlier source leads after #1957 are now corrected in [compileSimple L300–320](https://github.com/conductor-oss/conductor/blob/27989da47c041249ee5fbf83799ba46b9865f1f8/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentCompiler.java#L300-L320) and [wrapWithGuardrails L2107–2112](https://github.com/conductor-oss/conductor/blob/27989da47c041249ee5fbf83799ba46b9865f1f8/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/MultiAgentCompiler.java#L2107-L2112); both now apply existing timeout helper. This supersedes the earlier current-path observation, not the historical evidence in #1956. [New test L37–73, L139–170](https://github.com/conductor-oss/conductor/blob/27989da47c041249ee5fbf83799ba46b9865f1f8/agentspan/src/test/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentTimeoutCoverageTest.java#L37-L73) checks generated definitions for every strategy using identical 300s or zero; [recursive collector](https://github.com/conductor-oss/conductor/blob/27989da47c041249ee5fbf83799ba46b9865f1f8/agentspan/src/test/java/org/conductoross/conductor/ai/agentspan/runtime/compiler/AgentTimeoutCoverageTest.java#L139-L170) excludes dynamic definition expressions by construction. PR author reports 28 of 29 tests failed before fix and module tests pass after; author explicitly did not run test-harness E2E. No independent execution or first released correction established. Counterevidence: keeping an explicit shorter parent bound may be correct; zero means no workflow timeout in this implementation, not unlimited entitlement to resources. No unequal parent/child budgets, elapsed restart, execution/cancellation or effect evidence in this compile-only test. PR explicitly leaves other workflow types outside scope.

**Second critique and route:** [current OD-005 L54–99](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/94620257b1963cd0dc9e71f724fba02a4b6711de/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L99) leaves exact budgets in owner scope; [current Runtime capacity admission plan L101–114](https://github.com/agent-teams-ai/agent-runtime/blob/7960ced3c4bd3d7d367ea42e311045c677c01ba4/docs/architecture/capacity-admission-delivery-plan.md#L101-L114) protects replay/age/budget and includes parent waiting for child. Retain earlier alternatives and scores: A existing owner propagates admitted remaining deadline through selected nested boundaries and separately reconciles physical stop (U9/N8/C3, direct fit but clock/adapter proof needed); B bounded feature-owned sequential profile, no general recursive compiler (U9/N9/C2, smaller promise). This repair does not justify changing either score or adding a workflow engine, deadline field or new gate. P/T LOC and days remain unknown pending actual selected nested path. Strengthen earlier smallest falsifier, if an output guardrail or no-tool child actually belongs to the selected profile: parent 300s, child 100s, useful work after 75s must not fail due to undeclared default 60s; reverse remaining-parent 30s, child 100s, restart before retry; no renewal of parent budget or new effect after cutoff, no premature physical release. Positive normal completion and independently progressing eligible work. For an unsupported profile defer rather than implement compiler parity. Existing Orchestrator #160 inspected two patches concerning actual blocked SQL and drain, not nested deadline qualification. Two self-critique passes; independent review pending.


### Catalog 27, E2/E5/M5 — fresh CAS version does not make a stale replacement current (2026-12-09 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for application owner revision discipline; defer Elasticsearch-specific metadata operations unless selected. P1 before exposing mutable shared registration contracts; late exposure: durable mutation identity/revision, public success semantics, cross-store reconciliation. No workflow-history loss shown.

**Evidence and first critique.** [Temporal #13731](https://github.com/temporalio/temporal/issues/13731) reports self-hosted v1.32.2 with Elasticsearch Visibility, eight distinct CLI registrations returned OK and only one listed; open, no comments. [Tagged operator L194–239](https://github.com/temporalio/temporal/blob/v1.32.2/service/frontend/operator_handler.go#L194-L239) builds a full replacement from an earlier snapshot after mapping call; [manager L165–188](https://github.com/temporalio/temporal/blob/v1.32.2/common/searchattribute/manager.go#L165-L188) rereads cluster metadata and saves the stale replacement using the later version, discarding the applied boolean. Current default-branch [47137bb0 operator L305–319](https://github.com/temporalio/temporal/blob/47137bb0c7464633ca6cd6e7a3d983bbc7a206b8/service/frontend/operator_handler.go#L305-L319) and [manager L165–188](https://github.com/temporalio/temporal/blob/47137bb0c7464633ca6cd6e7a3d983bbc7a206b8/common/searchattribute/manager.go#L165-L188) retain the relevant mechanism. Source supports the lost-update hypothesis even with a successful version check. It does not establish a defect in ordinary workflow execution, SQL alias registration or all metadata operations.

**Candidate patch:** all thirteen patches of open [#13732](https://github.com/temporalio/temporal/pull/13732/files), head [9a37d4ea](https://github.com/temporalio/temporal/tree/9a37d4eaed6dd9ca4ce6563e07dcead4ecd58bc0), inspected. Delta applied to freshly read metadata, matching version passed to persistence, bounded 8-attempt retry on typed conditional conflict only, false/no-error becomes unavailable, SQL/Cassandra conflict typing changed with admin caller mapping. Real SQLite metadata + mocked Elasticsearch handler fixture delays B after initial read, commits A, then releases B; expects both distinct entries and pre-existing entry. Manager mocks cover stale removal and unapplied write; test preserves existing type if requested addition differs. Author reports 25 race-detector runs, not independently executed. Mapping still precedes metadata and may succeed before exhausted conflict or ambiguous failure; duplicate-name differing types and concurrent add/remove semantics need explicit contract, not blind merge. No merged/released repair established.

**Second critique / owner fit.** Current [OD-005 L40–68](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/bf8b5f672dbf5723d411753d03d587039a962201/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L40-L68) records application persistence as business truth, Temporal as scheduling progress, stable mutation command IDs/receipts and expected revision. A: retain owner-local semantic mutation bound to the snapshot revision; on confirmed conflict reread and re-evaluate only if semantics/authority permit, reconcile partial external registration (U9/N8/C2: directly preserves existing command authority, integration witness needed). B: no custom dynamic search-attribute registration in initial profile; predeclare selected metadata under one existing deployment owner, serialize explicit changes and verify readback (U9/N9/C1 within smaller promise). No Elasticsearch dependency, new version field, workflow engine or universal CAS service implied. Incremental LOC/days unknown pending actual selected registration/adapter contract.

**Smallest falsifier:** two authorized independent registry mutations read r, A commits, B reaches commit with stale payload and newer revision; both success responses require both changes retained or explicit conflict/reconciliation. Include same-name incompatible type and partial mapping/metadata failure if the external registry is selected; do not claim completion from external acceptance alone. Positive unchanged registration and legitimate explicit replace against expected revision. Prerequisites: existing semantic owner and expected-revision/receipt contract, selected registry profile (if any). Two self-critique passes; no independent execution, product qualification or reviewer approval.

### Catalog 27, E4/C4/D4 — cancelled queue maintenance is not proof of a failed database pool (2026-12-10 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question for selected self-hosted Temporal release and matching topology; already covered/prove for separation of application outcome from scheduling/storage recovery. P2 for reported diagnostic noise, P1 only if a selected profile promises isolated progress during cancellation; late exposure: deployment role/pool scope, cancellation and recovery contract, not a new engine or schema.

**Evidence and diagnosis challenge.** [Temporal #13715](https://github.com/temporalio/temporal/issues/13715) reports PostgreSQL/GKE multiple matching replicas on v1.30.9, idle unload concurrent with periodic ACK persistence; 52/52 sampled error lines correlated with idle unload in the same millisecond, no functional impact reported. Reviewer reports cancellation on 06c567ee no longer emits Unavailable; author counters that bad-connection and already-rolled-back transaction variants lack the original cancellation cause. These are reported observations, not independently reproduced. [v1.32.3 reader L184–195](https://github.com/temporalio/temporal/blob/c8674d7ed1aca1ffa9836bfb66e39e9d35c7745f/service/matching/task_reader.go#L184-L195) logs non-condition-failed persistence errors; [stop L302–320](https://github.com/temporalio/temporal/blob/c8674d7ed1aca1ffa9836bfb66e39e9d35c7745f/service/matching/physical_task_queue_manager.go#L302-L320) attempts final ACK before cancelling context. All seven patches of merged [#12083](https://github.com/temporalio/temporal/pull/12083/files), head [5d8e3b5e](https://github.com/temporalio/temporal/commit/5d8e3b5e80e81e6cfe8a51596fb3fd0714c2e5c0), inspected: SQL conversion preserves wrapped cancellation/deadline, reader suppresses typed cancellation, test exercises conversion of wrapped errors and a synthetic non-cancellation connection-reset error, not real cancelled transaction/pool churn. Current [98ab73e3 SQL conversion L53–96](https://github.com/temporalio/temporal/blob/98ab73e3206f6cdf9a5229f51693c7dcd9214b86/common/persistence/sql/common.go#L53-L96) still maps other errors to Unavailable; [handle error conversion L157–168](https://github.com/temporalio/temporal/blob/98ab73e3206f6cdf9a5229f51693c7dcd9214b86/common/persistence/sql/sqlplugin/db_handle.go#L157-L168) can force pool reconnect on ErrBadConn and other transport errors without caller context; [reconnect](https://github.com/temporalio/temporal/blob/98ab73e3206f6cdf9a5229f51693c7dcd9214b86/common/persistence/sql/sqlplugin/db_handle.go#L71-L116) clears the handle, asynchronously closes old pool and throttles refresh. This is a conditional remaining mechanism, not proof idle unload reaches it in current main: old reader path returns 404 on this revision and replacement matcher paths are not traced. Genuine bad connections require safe retirement even if caller concurrently cancels; suppressing all errors on ctx.Err would hide real outages or ambiguous effects. No matching new fix in issue-number search, first release of #12083 unknown, no independent execution or observed work loss.

**Proportionality challenge.** Current [OD-005 L44–74](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L44-L74) retains Temporal as replaceable scheduling adapter, app receipts and selected worker topology pending. Adjacent actual [Orchestrator #98](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/98/files) at [7e82c79d](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/7e82c79dbc0584367b963389d7bfcd6c3cba9459) contains Activity PG release-uncertainty tests: real disposable PG readback after injected post-COMMIT release error and no retry; distinct from Temporal server matching, not evidence of its pool isolation. Existing unmerged research [#80](https://github.com/agent-teams-ai/engineering-research/pull/80) at d558742e4f46dbb5c082c174798a9561cf31ab25 covers OpenFGA cancellable acquisition, a different deadlock mechanism; do not duplicate its decision route. A: retain owner-local receipt/unknown semantics and qualify cancellation versus actual connection failure on selected Temporal profile, use supported upstream diagnostics/recovery (U8/N8/C2: high fit, current matcher path and actual server behavior unresolved). B: unchanged limited initial profile, do not promise independent queue progress or introduce new pool isolation until measured need; observe ordinary upstream health and reconcile ambiguous application operations using existing IDs (U9/N8/C1 within restricted promise). No fork, new recovery owner or generic cancellation mapper. Incremental LOC/days unknown pending chosen release/profile and any reproduced failure.

**Smallest falsifier:** disposable selected SQL-backed Temporal profile, hold ACK maintenance at statement and pre-COMMIT boundaries while idle unload cancels, retain independent queue work; record typed cause, actual pool/checkout lifecycle, accepted app mutation readback and successor progress. Compare genuine transport failure, no cancellation and completed ACK controls. No cancellation alone may authorize duplicate business effect; no suppression of genuine outage. Prerequisites: selected exact server release and matcher topology, declared isolation envelope, existing application receipt/reconciliation. Two self-critique passes; no independent test, product qualification or reviewer approval.

### Catalog 25 / E4/C2/M5 — an explicit timeout value is not an internal protocol-mode sentinel (2026-12-10 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question for selected Runtime/Run Orchestration timeout profiles; P1 before publishing a configurable timeout contract, P2 for unselected infrastructure. Late exposure: persisted/published duration semantics, protocol compatibility and retry/admission behavior across versions. No Restate dependency or product defect established.

**Diagnosis challenge.** [Restate #6230](https://github.com/restatedev/restate/issues/6230) (open, no discussion returned) reports v1.8.1 on macOS/aarch64 and TS SDK 1.18.4: zero inactivity switches bidirectional attempts to request-response; zero abort timeout causes repeated failed request-response attempts, including a simple echo in the reporter's fixture. Tagged [v1.8.1 source 20efb1b8](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/crates/invoker-impl/src/invocation_task/service_protocol_runner_v4.rs#L165-L175) and [abort loop L717–720](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/crates/invoker-impl/src/invocation_task/service_protocol_runner_v4.rs#L717-L720) contain these branches. Current [bda4835b mode L165–175](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/invoker-impl/src/invocation_task/service_protocol_runner_v4.rs#L165-L175), [worker config L459–472](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/types/src/config/worker.rs#L459-L472), [metadata L664–672](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/types/src/schema/metadata/mod.rs#L664-L672) and [L758–765](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/types/src/schema/metadata/mod.rs#L758-L765) retain explicit internal zero for request-response. Counterevidence: zero is deliberate internally; current [inactivity loop L629–643](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/invoker-impl/src/invocation_task/service_protocol_runner_v4.rs#L629-L643) accounts for output backpressure and [abort L771–776](https://github.com/restatedev/restate/blob/bda4835b0f5e18bc3e9cdb87818b8d31c682a792/crates/invoker-impl/src/invocation_task/service_protocol_runner_v4.rs#L771-L776) only arms this branch while capacity permits. Thus zero does not prove every current attempt aborts before responding; exact select ordering and current config/API validation need qualification. No matching fix PR found by issue-number search, no matching upstream regression inspected, no independent execution or released correction established. This extends the existing catalog 25 suspension/progress work and is distinct from catalog 27's Temporal retry-delay override: public watchdog configuration can also alter execution mode.

**Proportionality challenge.** Current [OD-005 L19–29](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L19-L29) keeps the accepted replaceable Temporal adapter and application authority; [L72–74](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L72-L74) leaves retry budgets/topology unresolved. [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-004-runtime-capability-ports.md) retains provider-specific capability mapping and product retry authority. A: if exposing configurable watchdogs, qualify native semantics for absence, explicit zero, positive value and disable (only if supported), keep existing adapter boundary and reject unsupported values before admission (U9/N8/C2: fits existing boundaries, exact profile validation outstanding). B: no change to narrow initial profile, use qualified fixed positive native defaults, no configurable disable or protocol switch promised (U9/N9/C1 for limited scope). Do not conflate transport silence, elapsed Work deadline, retry delay and actual custody; no generic clock/timeout service, new field or engine. Production/test LOC and days unknown until an owner selects the exposed surface.

**Smallest falsifier:** on selected disposable native adapter, compare omitted, zero and positive watchdog values on an inert fast operation and a silent operation with one retained pending input; where exposed, test the same values at startup and configuration update, then restart. No silently changed mode or repeated admissions for invalid input; supported intentional suspension/timeout remains distinct from cancellation and actual release. Positive control: supported short timeout triggers only declared behavior; no new provider effect merely because transport times out. Prerequisites: actual selected profile, existing timeout/receipt boundary and finite retry policy. Two self-critique passes; independent review pending.

### Catalog 25 / S1/M5/D5 — preserving the selected target is separate from rewriting client configuration (2026-12-10 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the selected Target/Client Profile boundary; historical upstream defect fixed on main, release inclusion not established. P1 before persisting and publishing target selection; P0 only before promising no cross-target mutations. Late exposure: stored profile identity, trusted endpoint binding and upgrade/repair behavior. No wrong-target mutation or disclosure reported.

**Diagnosis challenge.** [Restate #6227](https://github.com/restatedev/restate/issues/6227) reports 1.8.1-style saved profile and 1.8.2-rc.2: an unrelated config write removes the legacy selection, then the next command silently selects local; login may claim it retained the previous profile. Maintainer [discussion](https://github.com/restatedev/restate/issues/6227#issuecomment-7557816852) favors explicit re-login over migrating secrets and rejects silent local fallback; [reporter clarification](https://github.com/restatedev/restate/issues/6227#issuecomment-7580178048) distinguishes saved name from credentials. [RC2 source bea22382 L394–433](https://github.com/restatedev/restate/blob/bea2238237896457052145fd33795b2ea0894bef/cli/src/cli_env.rs#L394-L433) reads raw TOML then atomically writes it and removes the legacy file, without preserving the name in the generic loader. All three patches of merged [#6231](https://github.com/restatedev/restate/pull/6231/files), head [c28861fd](https://github.com/restatedev/restate/commit/c28861fda133aa77f99be15f661e1e51e7288dfc), inspected: mutating loader transfers a nonempty old profile only if the new key is absent/empty, raw view stays raw, regression tests preserve selection on unrelated removal and clear it on intentional removal. Current merge [805a9f00 L394–450](https://github.com/restatedev/restate/blob/805a9f0089ea2369f573397d6188fecb2c28fedb/cli/src/cli_env.rs#L394-L450) contains the repair. Author reports CLI tests and five command replays plus cloud-login test; not independently executed. Atomic config replacement is a strength, but the inspected test does not establish concurrent writers, power loss, account revocation or atomicity across both files. In particular, the new file is committed before legacy-file deletion; if an explicit clear has committed but deletion fails, read fallback to the surviving legacy file is a source-derived possibility, not a reproduced defect. Intentional removal and explicit re-login are valid different outcomes. [Release listing](https://github.com/restatedev/restate/releases) at review shows rc.2 (bea2238, Dec 8) before the Dec 10 merge; no released corrective binary verified.

**Proportionality challenge.** [Current Orchestrator local-host lifecycle L288–348](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/architecture/local-host-lifecycle.md#L288-L348) separates Client Profile, Target and Execution Directory, disallows project override of endpoints/trust and silent target fallback. [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md) retains typed incompatible-client behavior and no silent target fallback. Actual [#142 SDK patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/142/files) at [b039dcdb](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/b039dcdb8216f49ae8d04db37d552412356036af) documents service-profile and separate qualification only; not CLI implementation or proof. A: preserve effective profile/target binding across unrelated supported writes via existing Client Profile owner, verify actual destination/trust at invocation (U9/N8/C2: directly fits accepted separation, crash/concurrency proof needed, small owner-local behavior). B: no compatibility conversion in initial new-product profile; refuse unreadable/unsupported config or missing selected target and require explicit selection/login, never auto-bootstrap local in its place (U9/N9/C1 within narrower promise). Keep existing owner, no old Desktop migration, universal config migration service, extra identity registry or credential transfer implied. LOC/days unknown pending actual selected persistence format and supported upgrade matrix.

**Smallest falsifier:** two disposable targets with distinct immutable identities and inert counted writes; select A, change an unrelated preference/profile, reload and issue a harmless operation. It must reach A only or explicitly refuse. If supported upgrade changes representation, repeat across interruption before/after committing the replacement; explicit switch/clear and expired credentials are controls. Prerequisites: current target-resolution authority, supported config versions and target identity check. No live targets, independent execution, product qualification or reviewer approval; two self-critique passes.

### Catalog 25 / E5/D4/M5 — interactive watch presentation cannot own machine diagnostic output (2026-12-10 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for existing typed operational status; defer interactive watch outside initial supported profile. P2 for reported CLI failure, P1 only before publishing a machine-consumable observation/error stream. Late exposure: stdout/stderr, exit/result and consumer compatibility, not durable execution truth. Distinct refinement of the earlier #6189 machine-output finding: cleanup on watch exit and terminal detection rather than missing command serializer.

**Diagnosis challenge.** [Restate #6221](https://github.com/restatedev/restate/issues/6221) reports released v1.8.1 on macOS with crossterm 0.29.0: failing command in watch mode keeps exit 8 but loses diagnostic; piped JSONL watch exits 1, zero records, escape sequences; no independent reproduction. Current [watcher at 805a9f00](https://github.com/restatedev/restate/blob/805a9f0089ea2369f573397d6188fecb2c28fedb/crates/cli-util/src/ui/watcher.rs) attempts to set both console sinks to a shared memory console, then unconditionally enters alternate screen, uses terminal size/cursor queries; error branch drains buffer but does not restore sinks and redraw errors bypass it. [Output module](https://github.com/restatedev/restate/blob/805a9f0089ea2369f573397d6188fecb2c28fedb/crates/cli-util/src/ui/output.rs) uses OnceLock::set, whose result is ignored; a previously initialized console could also prevent capture, so not every invocation necessarily loses stderr. The JSON rejection is deliberate, not a failed advertised JSON document mode. Both patches of open [#6228](https://github.com/restatedev/restate/pull/6228/files), head [9714539c](https://github.com/restatedev/restate/commit/9714539ce700d1c729c1b2ecd3c47a3fb2d96b39), inspected: ArcSwap sinks, non-TTY tick loop with direct output, TTY guard restores sinks on drop; tests force non-TTY branch with in-memory sinks and simulate guard drop without entering the alternate screen. Author reports manual pipe/PTY checks and cargo tests, not independently run. Counterevidence/remaining risk: real JSONL serialization depends on command, TTY redraw drains buffers before fallible cursor query, global sink swaps are not concurrent-context ownership; no claim all diagnostics preserved or fix merged/released. No comments returned on original issue.

**Proportionality challenge.** [Current local Host lifecycle L323–348](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/architecture/local-host-lifecycle.md#L323-L348) requires machine-readable status, bounded waits, typed degradation; [#142 exact SDK patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/142/files) at b039dcdb8216f49ae8d04db37d552412356036af separates actual service behavior from consumer qualification. A: preserve existing typed admin results; if interactive watch is offered, isolate terminal rendering from machine serialization and retain errors across exit/drop (U8/N8/C2: fits existing surface, real pipe/PTY checks still needed, scoped adapter). B: initial profile uses one-shot machine status and explicit bounded caller polling; reject unsupported combinations before escape output and keep existing error result (U9/N9/C1 within reduced scope). No global console abstraction, general streaming service or new protocol implied. LOC/days unknown until actual supported CLI mode is chosen.

**Smallest falsifier:** disposable admin target, supported one-shot status and optional watch via pipe/PTY; inject typed dependency failure on second read, cancel a pending read, induce output sink failure. For supported machine mode stdout contains only declared records and failure remains distinguishable by documented exit/error semantics; unsupported watch rejects clearly. Control: successful typed read and interactive redraw never change selected target or execution truth. Prerequisites: chosen CLI modes, existing SDK/admin-client error contract; only qualify claimed mode, no inference of lost Work. Two self-critique passes; no independent execution, product qualification or reviewer approval.

### Catalog 47 comparator / D4/D5/E1/M5 — supported persistence composition versus boot and durable registry coverage (2026-12-11 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for selected PostgreSQL-only authority; defer additional engines; open question only for exact profile qualification and registry/index recovery if such a capability is selected. P1 before promising installed deployment support, P0 for a profile that promises durable schema metadata. Late exposure: persistence ownership, migration/boot graph and public schema identity, not a reason to adopt Conductor or Cassandra.

**Evidence:** [Conductor OSS #2009](https://github.com/conductor-oss/conductor/issues/2009), open, author reports Cassandra profile cannot boot on v3.34.10 and v3.35.0-rc4 (reported working v3.32.6), Spring missing SchemaDAO followed by session-close errors. No comments returned; no independent boot executed. Inspected v3.34.10 [0ed1e78c](https://github.com/conductor-oss/conductor/commit/0ed1e78c1dea800292f6e2965cfad61f5a3041f5) [Cassandra wiring](https://github.com/conductor-oss/conductor/blob/0ed1e78c1dea800292f6e2965cfad61f5a3041f5/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/config/CassandraConfiguration.java) has no SchemaDAO bean. Current inspected main [d3943e8a](https://github.com/conductor-oss/conductor/commit/d3943e8aebfc0d9d444a74bcedcf7eb6b089c02b) [wiring L42–140](https://github.com/conductor-oss/conductor/blob/d3943e8aebfc0d9d444a74bcedcf7eb6b089c02b/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/config/CassandraConfiguration.java#L42-L140) likewise lacks it; [SchemaService](https://github.com/conductor-oss/conductor/blob/d3943e8aebfc0d9d444a74bcedcf7eb6b089c02b/core/src/main/java/org/conductoross/conductor/service/SchemaService.java#L74-L90) requires a DAO. [Fallback L26–45](https://github.com/conductor-oss/conductor/blob/d3943e8aebfc0d9d444a74bcedcf7eb6b089c02b/core/src/main/java/org/conductoross/conductor/dao/schema/InMemorySchemaDAO.java#L26-L45) is a conditional component explicitly documented as volatile and non-shared. Why the fallback did not engage in the reported boot remains unproved without the actual context-condition trace.

Open [#2012](https://github.com/conductor-oss/conductor/pull/2012/files), head 472438a08297153345ca37d4e2a8d5d15fff7f7d: reviewed all six file changes, including bean wiring, new definition/index tables, CQL, DAO and Spock spec. [DAO L110–210](https://github.com/conductor-oss/conductor/blob/472438a08297153345ca37d4e2a8d5d15fff7f7d/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/dao/CassandraSchemaDAO.java#L110-L210) saves/deletes payload and listing index with separate session calls; full list reads index then payload, skipping missing payload. [DAO tests](https://github.com/conductor-oss/conductor/blob/472438a08297153345ca37d4e2a8d5d15fff7f7d/cassandra-persistence/src/test/groovy/com/netflix/conductor/cassandra/dao/CassandraSchemaDAOSpec.groovy) instantiate DAO directly on Cassandra fixture and assert CRUD, listing/version order, missing entries and counts, not whole service boot, crash between statements or concurrency. Candidate not merged; first released repair unknown.

**Diagnosis challenge:** explicit persistent binding is a plausible repair to reported boot and volatility, not proof of repaired Spring boot or upgrade. Inference from separate writes: if payload succeeds and index write fails, direct lookup may find an item the list omits until reconciliation; if delete succeeds only for payload, shortened index may retain an entry. This is a source-derived failure window in the candidate, not an observed loss or claim of all Cassandra consistency behavior. Successful sequential CRUD is useful counterevidence but cannot falsify it. Volatile fallback is explicit in source and may be fine for inline-only profile, never silently equivalent to durable registry.

**Necessity challenge:** accepted [ADR-0114 L286–305](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0114-canonical-backend-stack-and-distributed-role-adoption.md#L286-L305) chooses native PostgreSQL for local/server without SQLite/PGlite fallback; [OD-003](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-003-persistence-composition.md) retains lifecycle and qualification. Actual open [#142 SDK profile patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/142/files) at b039dcdb8216f49ae8d04db37d552412356036af distinguishes canonical schemas from service/installed consumer qualification; no registry or backend implementation is authorized there. A: retain single selected PostgreSQL authority, existing owner migrations/atomic metadata mutations and existing supported-profile boot/recovery proof (U9/N9/C1: fits accepted direction, avoids duplicate persistence, scope limited to selected profile; actual qualification still required). B: only if owner later chooses a genuinely separate engine profile, make its durable capability composition explicit and prove lookup/list/restore parity using owner-local contracts (U6/N7/C5: low present fitness, more failure modes and qualification maintenance). Do not select B now; reject implicit volatile substitute for either durable profile. No new registry, second engine, generic adapter or check. LOC/days unknown absent a concrete uncovered consumer.

**Smallest falsifier:** install supported local/server profile using existing disposable packaged fixtures; make required persistence dependency unavailable and verify typed failure without opening a second authority; restore correct dependency, write one feature-owned durable metadata record, restart and read the same identity. If a profile advertises indexed listing, additionally interrupt publication after owner mutation and verify bounded recovery/consistent lookup and list under its specified semantics; do not require a new registry to run this case. Prerequisites: actual materialized owner schema/metadata feature and selected deployment qualification. Two self-critique passes; independent review pending.


### 2026-12-11 — Catalog 27 / E1/D5/M5: bootstrap defaults must not resurrect removed owner state

**Status: already covered/prove for feature-owned durable state; open question for any future default-following metadata policy. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing a mutable durable configuration contract; late change may require separating seed provenance, explicit operator removal and version migration. Not a new product gap ID.

**Evidence and diagnosis challenge.** [Temporal #13644](https://github.com/temporalio/temporal/issues/13644), open, no issue comments: author reports v1.31.2 self-hosted Elasticsearch 7.17.3 Visibility with persistent dev-server database, removal of a preallocated attribute followed by restart resurrects it; author says v1.32.2 unchanged. Inspected [v1.32.2 bootstrap](https://github.com/temporalio/temporal/blob/6d085822273f4336796e6959c73ab1d14a23eb77/temporal/fx.go) and current [main L652–719](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/temporal/fx.go#L652-L719): both seed both configured visibility store entries without distinguishing engine. [Current additive merge L870–901](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/temporal/fx.go#L870-L901) inserts absent names. This supports the reported mechanism, not an independently observed restart or lost workflow execution. The same pool is deliberately used by SQL and may be needed by Elasticsearch in namespace alias mode: deleting all seeded names or making all defaults immutable would not be an equivalent repair.

[Open candidate #13645](https://github.com/temporalio/temporal/pull/13645/files), exact head [db8d5037](https://github.com/temporalio/temporal/commit/db8d5037b49a42b0dcc17ac8bd3a6d85540bfac2): all three patches inspected. [Bootstrap helper](https://github.com/temporalio/temporal/blob/db8d5037b49a42b0dcc17ac8bd3a6d85540bfac2/temporal/fx.go) skips ES when alias flag is off; the additive merge does not prune existing entries for a skipped ES index, while included stores can still receive missing seed names. [Tests](https://github.com/temporalio/temporal/blob/db8d5037b49a42b0dcc17ac8bd3a6d85540bfac2/temporal/fx_test.go) assert SQL/ES/mixed map composition and unchanged persisted entries for empty/absent seed; not a restart test. Test-cluster patch passes a no-op dynamic config collection; [author follow-up](https://github.com/temporalio/temporal/pull/13645#issuecomment-7523861049) reports instrumentation and suite passing because actual server startup invokes provider with real overrides. Author also reports manual restart reproduction, not independently run here. Counterevidence: fixed pool semantics may legitimately reintroduce required infrastructure metadata; candidate does not erase old entries and samples dynamic flag at startup, leaving mixed configuration/rolling process transitions as a qualification question. No merged or released matching repair established.

**Necessity challenge.** Current Orchestrator main [2526abd0](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/2526abd0080782a2ff9627cfbf0624ee7396af76), [OD-003 L24–53](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-003-persistence-composition.md#L24-L53) preserves feature-owned immutable SQL migrations and capability-owned units of work; one PostgreSQL authority. Actual [#142](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/142/files) SDK patch at b039dcdb8216f49ae8d04db37d552412356036af distinguishes canonical feature contracts and installed-consumer qualification; not seed-policy implementation. A: keep existing owner and one-time/versioned initialization for mutable feature state, with explicit administrative mutation semantics (U9/N8/C2: direct fit, restart witness needed, bounded owner-local effort). B: no new default-following feature, use existing immutable migrations and explicit operator configuration only (U9/N9/C1: narrower promise, avoids automatic reseeding). Prefer B where no actual mutable seeded catalog exists; A is a proof obligation if it does. Do not add tombstones, generalized seed engine, second store or change Temporal's selected profile from this report. LOC/days unknown pending actual affected feature.

**Smallest falsifier:** disposable materialized feature with an owner-declared removable seeded item, remove it via supported authority, restart same version and read it as absent; repeat across a supported update and rollback only where promised. Positive control: required immutable migration metadata remains present and a fresh install still initializes expected defaults; unrelated owner data unchanged. If no mutable seeded item is supported, do not create one to satisfy this example. Prerequisites: existing feature schema, actual supported removal and boot/migration fixture. Two self-critique passes; independent review pending, no upstream/product tests executed.

### 2026-12-11 — Catalog 27 / C2/C4/C5/D4: serialized cache bytes are not a physical memory envelope

**Status: already covered/prove for selected deployment resource calibration; exact Temporal cache configuration remains an open qualification question. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing resource promises and local/server topology; P0 before advertising a bounded capacity profile. Late exposure: process sizing, concurrency and isolation assumptions may need revisiting, not a new durable schema.

**Evidence and diagnosis challenge.** [Temporal #13800](https://github.com/temporalio/temporal/issues/13800), no comments returned, author reports Linux v1.32.2/main 16fab0b0: 4 MiB weighted cache retained 56.14–61.95 MiB live Go heap across three synthetic ActivityTaskScheduled event shapes after GC (14.04–15.49x). This is author-reported isolated cache evidence, not a measured full-server multiplier, OOM or lost workflow. Inspected [exact main cache L232–234](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/service/history/events/cache.go#L232-L234) charges protobuf Size(), not decoded object/key/list overhead; [L80–94](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/service/history/events/cache.go#L80-L94) sets TTL but no background eviction option; [LRU L148–155](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/common/cache/lru.go#L148-L155) defaults that option off. [LRU L349–366](https://github.com/temporalio/temporal/blob/16fab0b0b03fe213cb1aa4a107643c52a52395e4/common/cache/lru.go#L349-L366) evicts by weighted size and retains entry/key/value. Counterevidence: the cache is genuinely bounded in its declared accounting unit; size mismatch is workload-dependent and TTL may be enforced during access/eviction. Idle RSS need not fall immediately after objects are freed; do not conflate GC live heap, RSS and cgroup use or extrapolate the author's ratio to our selected workload.

Related open [#10523](https://github.com/temporalio/temporal/pull/10523/files), head [802327b2](https://github.com/temporalio/temporal/commit/802327b28fd2fd308e8bfe6637e4d30750475aa7), all five patches inspected: wires existing background eviction into host/shard event cache via dynamic setting, default false, 1 minute loop, 1024 max per call. [Test patch](https://github.com/temporalio/temporal/blob/802327b28fd2fd308e8bfe6637e4d30750475aa7/service/history/events/cache_test.go) adapts constructor with default settings, not a new enabled-eviction or heap assertion. Author reports a separate 2500-concurrent-workflow benchmark with reduced memory after enabling eviction; not independently verified. It does not change weighting or establish a physical cap; eviction can increase persistence reads. No merged/released matching repair established.

**Necessity challenge.** Current Orchestrator [2526abd0](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/2526abd0080782a2ff9627cfbf0624ee7396af76), accepted [ADR-0057](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0057-measurement-first-reliability-objectives.md) separates resource budgets from correctness and numerical SLO; [reliability objectives](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/architecture/reliability-objectives.md) requires full selected role-set memory/disk/queue calibration, idle/loaded conditions and cancellation/health/recovery under saturation. Actual OD-033 patch of [#171](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files) at 38695cfdb18468b20306c2a285f739e512f0fa1a suggests measuring cognitive versus durable-control overhead, not cache tuning or qualification. A: reuse selected Temporal and native supported config, calibrate actual memory and persistence load against declared profile (U9/N8/C2: fits accepted measurement boundary, workload-dependent evidence needed, bounded config/fixture effort). B: narrower no-change profile at demonstrated concurrency with conservative supported settings and sufficient headroom, no additional cache or unsupported tuning (U9/N9/C1 conditional on observed envelope; less throughput, fewer maintenance paths). Prefer B until A's actual sustained-load evidence supports larger advertised envelope; neither selects the unmerged patch, custom cache, second engine or generalized resource manager. LOC/days unknown until actual qualified config and workload fixture are identified.

**Smallest falsifier:** on selected isolated native/server Temporal profile, use existing qualification fixture with repeated small structured events and larger payloads, record configured cache unit separately from retained heap/RSS and host/container memory plus persistence reads. Run sustained load and a defined idle/recovery period spanning relevant retention/eviction; verify declared memory envelope and existing health, cancellation, durable progress and recovery guarantees at that admitted load. If not met, reduce supported envelope or calibrate supported knobs; don't infer success from cache_usage alone. Prerequisites: exact installed Temporal build/config, finite workload, approved profile limits and instrumentation. No numeric target or ratio is adopted from upstream. Two self-critique passes; no independently executed upstream/product test or qualification.


### 2026-12-11 — C5/E5/C4, reference infrastructure: bounded stream history does not bound routing metadata

**Status: already covered/prove for authoritative feed separation and resource budgets; exact selected edge/SDK reclamation behavior open. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before capacity/retention and role topology promises, P0 before advertising the supported sustained-load envelope. Late exposure: public recovery cursor and fanout ownership, role sizing; local map reclamation alone is reversible. Conductor OSS workflow engine, not the coding-workspace Conductor dossier.

**Correction and follow-up, 2026-12-11 UTC (supersedes the incident-attribution and fix-availability statements in the historical paragraph below).** The [edited original #2021](https://github.com/conductor-oss/conductor/issues/2021) and [draft #2022 at aa07ec433e8a705cd7a027c44eb26792ab8078bf](https://github.com/conductor-oss/conductor/pull/2022/files) explicitly retract the earlier production heap/OOM attribution: that deployment does not use sub-workflows, so the alias map is not populated there. The issue is now a source-reading report, not a measured production leak. Do not reuse the historical figures as evidence for this mechanism. No issue comments returned. The one changed file in #2022 was inspected: [exact candidate cleanup](https://github.com/conductor-oss/conductor/blob/aa07ec433e8a705cd7a027c44eb26792ab8078bf/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistry.java#L258-L269) scans the alias map for entries targeting each expired completed execution. It repairs the straightforward sequential cleanup case, but adds no test and the author states it was not built/tested. It performs a full map scan per expired target; late/concurrent registration after the scan, child/parent completion order and large expiration batches remain falsifiers, not reproduced failures. A reverse index would add lifecycle consistency complexity; do not adopt it without a measured need. This candidate is open draft, not a released fix. Existing U9/N8/C2 bounded edge and U9/N9/C1 restricted feed options and owner routes below remain conditional; lower incident evidence from reported operational harm to source-inspected unbounded retention only. The minimum witness must assert alias/resource reclamation, not merely absence of listeners, and protect a still-active parent. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Two self-critique passes; no independent execution or approval.

**Diagnosis challenge.** [Conductor OSS #2021](https://github.com/conductor-oss/conductor/issues/2021), 11 Dec, reports ~23k workflows/day, 0.1–1.97 Gi live heap over eight days, two OOM incidents (6 and 9 Dec), with child-workflow aliases. These are reporter observations, not isolated attribution or a benchmark of Agent Teams. No comments returned, author says repair incoming; no matching PR located in bounded search, exact deployed SHA and first fixed release unknown. Current [17052407 source L42–63](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistry.java#L42-L63) declares separate buffer, alias, sequence and completed maps; [L131–153](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistry.java#L131-L153) adds aliases and routes child events through parent. [L181–216](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistry.java#L181-L216) intentionally preserves aliases for late child events, comment anticipates parent cleanup; [L246–266](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/main/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistry.java#L246-L266) removes expired completed markers, buffers and sequences, not aliases. Thus the inspected lifecycle has no alias removal, a source-supported retention mechanism; observed heap growth/OOM attribution is not isolated. Counterevidence: bounded event buffer and retention exist, and immediate removal at child completion would break intended parent routing. Separate unbounded local subscriber queue is visible at L366; no claim that it caused this incident.

[Tests L112–168](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/test/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistryTest.java#L112-L168) verify child routing, parent remaining open on child completion and a test named completeCleansUpAliases. The latter only asserts hasListeners(child) is false after completing parent: removal of parent emitters alone satisfies it even with alias retained. [L221–242](https://github.com/conductor-oss/conductor/blob/17052407e6665582ca74bbe0d692647d42503178/agentspan/src/test/java/org/conductoross/conductor/ai/agentspan/runtime/service/AgentStreamRegistryTest.java#L221-L242) cover empty cleanup and recent history preservation, not expired alias cardinality. Tests read, not executed. No fix patch inspected because none located; no independent reproduction or product defect established.

**Necessity challenge.** Current accepted [ADR-0058](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0058-centrifugo-default-replaceable-client-realtime-edge.md) separates context-owned durable feeds from bounded Centrifugo reconnect cache, uses authoritative resync on gap/restart/expired position, includes slow-consumer conformance. [ADR-0057](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0057-measurement-first-reliability-objectives.md) owns resource budgets independently from correctness. Actual [Orchestrator #171 OD-026 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files) at 38695cfdb18468b20306c2a285f739e512f0fa1a discusses native delivery and coordination, not a new feed authority or stream retention implementation. A: use selected existing edge and feed recovery with bounded adapter-owned routing/subscription metadata, test actual reclamation and supported late-event handling (U9/N8/C2: existing separation; selected workload and lifecycle proof needed). B: no new parent/child alias map; expose only existing authorized scoped feeds and ordinary snapshot/resync in the narrower profile until composed live projections are actually required (U9/N9/C1 within narrower capability). Prefer B if composite fanout is not needed. Do not copy Conductor aliasing, invent a universal stream router or remove authorized durable history to bound transient memory. LOC/days unknown until selected edge profile and fixture.

**Smallest falsifier:** isolated selected edge/SDK and feature feed: repeat child/parent lifecycle and reconnect cycles at finite declared load, keep one active parent and one slow reader; expire temporary history, observe live resource counts and actual heap/RSS after a defined quiet period, not just event buffer length. Required live route keeps progress, completed routing/subscription metadata is reclaimed within declared policy, late facts either reach correct authorized feed or trigger explicit gap/resync, no stale route binds a successor or replays an effect. Canonical feed recovery and commands survive edge loss. Prerequisites: actual supported composed feed (if selected), exact edge configuration, declared retention/limits and observable resource measurements. Two self-critique passes; independent review pending.


### 2026-12-11 UTC — Catalog 47 / D5/E1/M5: follow-up to #2009, batch durability is not read isolation

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Refines the preceding Catalog 47 persistence-composition finding, not an independent incident. Already covered/prove for selected PostgreSQL authority; defer additional engines. P1 before freezing metadata consistency contracts; P0 before promising durable registry availability. Late exposure: storage composition, public delete/lookup/list consistency and reconciliation semantics.

**Evidence and diagnosis challenge.** Open Conductor OSS [#2009](https://github.com/conductor-oss/conductor/issues/2009) and current main [31af9dae](https://github.com/conductor-oss/conductor/commit/31af9dae3ed1cc0f0f3679403d427015e68ee5fd). [Current fallback](https://github.com/conductor-oss/conductor/blob/31af9dae3ed1cc0f0f3679403d427015e68ee5fd/core/src/main/java/org/conductoross/conductor/dao/schema/InMemorySchemaDAO.java) is documented volatile; [current wiring test](https://github.com/conductor-oss/conductor/blob/31af9dae3ed1cc0f0f3679403d427015e68ee5fd/core/src/test/java/org/conductoross/conductor/service/SchemaServiceWiringTest.java) explicitly injects that DAO instead of reproducing installed Cassandra boot. Earlier separate-session-call concern described head 472438a0, not the revised candidate. Open [#2012](https://github.com/conductor-oss/conductor/pull/2012/files) at c54d430ea8387df9315070adaad6f45429d2f302, six of eleven patches inspected: [DAO](https://github.com/conductor-oss/conductor/blob/c54d430ea8387df9315070adaad6f45429d2f302/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/dao/CassandraSchemaDAO.java), [CQL](https://github.com/conductor-oss/conductor/blob/c54d430ea8387df9315070adaad6f45429d2f302/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/util/Statements.java), [configuration](https://github.com/conductor-oss/conductor/blob/c54d430ea8387df9315070adaad6f45429d2f302/cassandra-persistence/src/main/java/com/netflix/conductor/cassandra/config/CassandraConfiguration.java), fallback comment, and both new Cassandra tests. The revised DAO batches both mutations, duplicates payload in the listing index (one query rather than per-key fetch), and reads before delete to report counts. This materially addresses the earlier separate-call failure window. The [CQL BATCH specification](https://apache.googlesource.com/cassandra/+/afdf567d53bdd123ec10e4674372539404e55e71/doc/modules/cassandra/pages/cql/dml.adoc) distinguishes logged eventual completion from single-partition isolation; do not equate this cross-table batch with an isolated SQL transaction. Concurrent readers may observe intermediate visibility and concurrent deletes may race with the pre-read count; these are inferred cases, not reproduced failures. Exact read/write configuration and reconciliation behavior remain unqualified.

[New wiring test](https://github.com/conductor-oss/conductor/blob/c54d430ea8387df9315070adaad6f45429d2f302/cassandra-persistence/src/test/java/com/netflix/conductor/cassandra/config/CassandraSchemaDAOWiringTest.java) runs a Cassandra container with selected configuration, mocked QueueDAO, and asserts the bean exists; it does not start the complete server or load SchemaService in its declared user configuration. [DAO test](https://github.com/conductor-oss/conductor/blob/c54d430ea8387df9315070adaad6f45429d2f302/cassandra-persistence/src/test/java/com/netflix/conductor/cassandra/dao/CassandraSchemaDAOTest.java) extends shared contract, reopens a connection to the same single-node LOCAL_ONE container; not database-process restart, concurrent readers or multi-node failure evidence. Tests inspected, not executed. Candidate open, no released fix established. Preserve the positive improvements and do not repeat the historical separate-write diagnosis against new head.

**Necessity challenge.** Accepted [ADR-0114 L286–305](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0114-canonical-backend-stack-and-distributed-role-adoption.md#L286-L305) retains PostgreSQL as sole authoritative store, without implicit volatile fallback. Actual [Orchestrator #142 persistence-boundary patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/142/files) at 801f2646b137fac9467ac40a012b947d4cd90332 explicitly retains Host connection lifecycle and rejects a second ORM facade/registry/coordinator; proposal not adopted here. A: no change to selected owner-local PostgreSQL persistence; test exact installed composition, transactions and read semantics where a real feature owns them (U9/N9/C1: selected direction, no extra layer, qualification conditional). B: only if a separate engine is explicitly chosen later, qualify its distinct consistency contract and recovery instead of pretending batch and SQL transaction equivalence (U6/N7/C5: unnecessary now, extra topology/maintenance and evidence burden). Retain A; no new registry, second store or general gate. Estimates unknown until a concrete uncovered feature and selected profile.

**Smallest falsifier:** reuse the preceding #2009 boot/restart case; only for an advertised atomic metadata operation, hold concurrent readers around owner mutation and interrupted acknowledgment; assert lookup/list and deletion result match the declared contract after recovery, with no second authority. If eventual visibility is explicitly supported, verify bounded convergence instead of imposing SQL isolation on that profile. Prerequisites: existing metadata feature, exact native storage/replica configuration, declared consistency semantics. Two self-critique passes; no independent execution or product qualification; independent review pending.


### Catalog 27 / E3/E5/E4 — write fencing does not make a cached read authoritative (2026-12-12 UTC)

**Status: already covered/prove for product authority separation; open targeted qualification question for engine HA observation. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing Run status/observation and hosted handoff contracts; P0 before advertising current authoritative results during engine failover. Late exposure: published state and revision semantics, topology and recovery behavior; not a justification for a second workflow engine.

**Diagnosis challenge.** [Temporal #13833](https://github.com/temporalio/temporal/issues/13833), open, no comments returned, main 33f8ae8b0e, reports five failing SQLite functional runs. The [closed unmerged test-only PR #13832](https://github.com/temporalio/temporal/pull/13832/files), head [b1183738](https://github.com/temporalio/temporal/commit/b11837381ca1fe34c01c59207cd87297ccc76c2c), sole 127-line patch inspected: starts one history host, caches RUNNING, advances range ID directly in persistence, writes a COMPLETED mutable-state snapshot and asserts that describe returns COMPLETED. It delays periodic shard writes for an hour; it is not a normal two-host workflow completion with close-event history, and no real ring transition or long-poll failure is demonstrated. At inspected main [33f8ae8b](https://github.com/temporalio/temporal/commit/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34), [controller getOrCreateShardContext](https://github.com/temporalio/temporal/blob/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34/service/history/shard/controller_impl.go#L225-L270) reuses a valid local context before checking ring ownership; [IsValid](https://github.com/temporalio/temporal/blob/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34/service/history/shard/context_impl.go#L1728-L1732) checks local lifecycle state. [Describe API](https://github.com/temporalio/temporal/blob/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34/service/history/api/describeworkflow/api.go) gets workflow lease with nil request clock; [consistency checker](https://github.com/temporalio/temporal/blob/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34/service/history/api/consistency_checker.go) accepts nil clock/predicate and [LoadMutableState L452–499](https://github.com/temporalio/temporal/blob/33f8ae8b0e9623dd7ec8bb37414bcd45b2f47b34/service/history/workflow/context.go#L452-L499) normally reloads only when absent (speculative failover exception). Counterevidence: ownership-loss detection, local context invalidation and conditional reloading exist; a cache lock is not a range-lease check, but the injected snapshot is not proof of a legal persisted terminal history, nor is stale reading evidence of accepted stale writes or actual duplicated effects. No matching merged repair/released correction established; upstream author result only, no independent execution.

**Necessity challenge.** Current Orchestrator main [2526abd0](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/2526abd0080782a2ff9627cfbf0624ee7396af76), accepted [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) separates Temporal history from authoritative business state; open [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains application APIs, stable receipt/revision, engine-independent owned state and reconciliation. Actual [Orchestrator #159 TEST patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159/files) head 2935ddeaf8d769cf327390aeaad0c939cc455d2a reads committed publication via separate connection and checks old receipt after disable/remove/restart; it is extension-host evidence, not engine HA qualification. A: no-change owner-local application state/receipt as authority; engine observations inform reconciliation, never reopen a terminal business result or grant retry authority alone (U9/N9/C1 within selected scope: directly fits accepted separation, no additional store). B: if selected profile exposes authoritative engine-native status, qualify its exact freshness/partition behavior, reject or refresh an unverified observation under existing owner before consequential use (U8/N8/C3: depends on engine guarantees, additional latency and HA tests). Prefer A; keep limited observation explicitly non-authoritative. Do not mandate per-read database leases everywhere, a custom shard fence or a second engine. LOC/days unknown pending selected status surface and profile.

**Smallest falsifier:** selected disposable native engine and owner application: obtain RUNNING observation, complete same Run through current owner, then delay/reorder old-engine observation during supported failover or observer replacement; public result remains the committed business terminal receipt, no duplicate admission, stale view cannot authorize effects. For hosted HA only, separately qualify real normal workflow completion across two history hosts and compare fresh describe/long poll against durable history, not direct database mutation. If engine observation is stale/unavailable, report its declared uncertainty and recover without reopening business state. Prerequisites: selected engine build/topology, owner-local receipts, supported failure fixture and observable durable history. Two self-critique passes; independent review pending.


### Catalog 27 / E4/E2/M5 — acknowledged schedule intents must survive batching and version changes (2026-12-13 UTC)

**Status: already covered/prove for owner-local command ordering and receipts; open targeted question for any selected native schedule adapter. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing schedule/control contracts; conditional P0 if an accepted consequential trigger can disappear. Late cost: command identity, aggregate revision and public acceptance semantics, replay compatibility; not a reason to add a scheduler.

**Evidence and diagnosis challenge.** Temporal Server OSS [#13538](https://github.com/temporalio/temporal/issues/13538), 4 Dec, describes the workflow-based scheduler on dev server v1.32.2/Go SDK v1.51.0: update setting paused then unpause, can reach the same workflow task; 142 of 200 schedules remained paused in one reporter run (not a measured rate conditional on same-task delivery), versus 0 of 200 when the client waited for the paused state to be observable. The [issue-thread confirmation](https://github.com/temporalio/temporal/issues/13538#issuecomment-7414303297) reports deterministic failing same-task controls, not independently executed here. [Tagged receive/drain](https://github.com/temporalio/temporal/blob/v1.32.2/service/worker/scheduler/workflow.go#L776-L845) writes one pending slot per signal type; [processing](https://github.com/temporalio/temporal/blob/v1.32.2/service/worker/scheduler/workflow.go#L1088-L1100) applies patch then update, regardless of arrival order. Two patches can overwrite one another; a manual trigger is not replaceable desired state. Current inspected upstream [a5575833 receive](https://github.com/temporalio/temporal/blob/a55758331857c781a15af304295fab0798b29fba/service/worker/scheduler/workflow.go#L895-L965) and [processing](https://github.com/temporalio/temporal/blob/a55758331857c781a15af304295fab0798b29fba/service/worker/scheduler/workflow.go#L1224-L1236) retain this shape. Counterevidence: separate workflow tasks avoid the reported race; durable receipt of a signal in history does not guarantee application of its semantic intent.

Open [candidate #13543 at a65252da](https://github.com/temporalio/temporal/pull/13543/files) has five changed files: inspected all three textual patches, two binary gzip history fixtures not decoded. [Workflow](https://github.com/temporalio/temporal/blob/a65252dafebe9b652bc9fc1021aaf9c6ee9c2142/service/worker/scheduler/workflow.go) queues callbacks at v15, preserves old single-slot behavior below v15, drains before continue-as-new and adds a selector while a start local activity is pending. [Test patch](https://github.com/temporalio/temporal/blob/a65252dafebe9b652bc9fc1021aaf9c6ee9c2142/service/worker/scheduler/workflow_test.go) asserts both arrival directions, two patches (one start), legacy behavior and the pending-start reverse-order regression; [review thread](https://github.com/temporalio/temporal/pull/13543#discussion_r4801667802) identified that draining two already-buffered channels can reorder before enqueue; revised code/test address the specified pending-start case, but not proof of global history order in every selector interleaving. Replay test registers a v15 fixture; default version is unchanged according to candidate description. Author-reported PASS only, no independent execution, merged/released fix or default activation established.

**Necessity challenge.** Current Orchestrator [22ec0652](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/22ec065283bdf9cfdf080737de143792eab8f5b3), [OD-005 L19–72](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L19-L72) (open, accepted constraints) separates application state from scheduling progress and requires stable command IDs, receipts, expected revisions, and replay. [Eventing L83–170](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L83-L170) specifies explicit ordering scopes, not global ordering. A: no-change owner-local semantic state/receipt, engine wakeups may coalesce only when the owner can reconstruct all required work; a non-replaceable trigger retains its individual outcome (U9/N9/C1: selected boundaries, small owner-local witness, conditional on implementation). B: native schedule control only if chosen for a real profile, pin version and qualify its ordered mutation/trigger semantics plus representative old-history replay (U7/N8/C3: useful for native features but engine version coupling and qualification burden). Prefer A; no new queue, universal sequence, or engine. LOC/days unknown until a concrete supported schedule feature and fixture are selected.

**Smallest falsifier:** on the selected disposable owner schedule/control path, hold processing while accepting update-to-paused then unpause; release and verify final unpaused state or explicit revision conflict (not silent inversion). Reverse order and separate-task controls; accept one manual trigger plus unpause, verify exactly one trigger disposition and no dropped action. Restart/replay across supported versions with receipts intact; no stale command gains new authority. Prerequisites: declared acceptance vs application semantics, stable identities, selected engine/version only if applicable. Two self-critique passes, independent review pending.

### Catalog 27 / E2/E5/S1 — retry validation cannot rewrite historical admission (2026-12-13 UTC)

**Status: already covered/prove for owner receipt semantics; open question for native CHASM adoption only if selected. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before publishing retry/receipt semantics, conditional P0 for externally consequential orphaned work. Late cost: semantic identity, fingerprint retention, separation of fresh admission from historical result disclosure.

**Evidence and diagnosis challenge.** Open Temporal OSS [#13448](https://github.com/temporalio/temporal/issues/13448), 2 Dec, reports a standalone Activity start accepted with two links; lowering a dynamic link cap to one before retry of the same request ID causes validation failure rather than return of original RunId. [Discussion](https://github.com/temporalio/temporal/issues/13448#issuecomment-7535086038) adds rolling deployment/namespace change and possible orphaned execution when the caller marks an already-running operation failed; explicitly low upstream priority, not measured incident frequency. Current [a5575833 start path](https://github.com/temporalio/temporal/blob/a55758331857c781a15af304295fab0798b29fba/service/history/chasm_engine.go#L250-L309) creates/validates the candidate before the create conflict; [conflict handler](https://github.com/temporalio/temporal/blob/a55758331857c781a15af304295fab0798b29fba/service/history/chasm_engine.go#L1227-L1256) validates execution ownership and recognizes RequestID only afterward. Counterevidence: create-first optimizes fresh starts, ownership checks are deliberate, and the described failure rejects rather than proving a second execution. Both [closed unmerged #13449 patches at 30421ad4](https://github.com/temporalio/temporal/pull/13449/files) add comments only to standalone Activity/Nexus call sites. No executable repair, independent test or released fix established. Reporter proposes failure-path lookup to avoid adding reads to every successful start; scope and error classification remain open. Do not generalize this CHASM path to all Temporal operations.

**Necessity challenge.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md), [Eventing receipt/fingerprint/expiry](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L83-L124), and open [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retain owner-local admission, authorization, durable dispatch and unknown outcomes. Actual paused Runtime [#260 at 0f9dfe3f](https://github.com/agent-teams-ai/agent-runtime/pull/260/files), two TEST patches inspected: cross-boot oracle asserts no duplicate dispatch/materialization/credential render for same/changed attempt or request handles after uncertain acknowledgment, and disposable SQL spike checks retained owner after committed claim. This is deliberately RED, SQL-only feasibility plus test oracle, not implemented cross-Host admission or policy-change receipt proof; pause respected, no change there. A: retain existing receipt and semantic fingerprint, authorized historical lookup distinguishes settled/unknown/expired from new rejection; current authority still gates disclosure and any fresh dispatch (U9/N9/C1: existing contracts, small additional witness). B: only for an explicitly selected native start path, use bounded failure-path reconciliation with original identity under current authorization rather than automatic new-key retry (U8/N8/C3: engine-specific evidence and error mapping required). Prefer A, defer B until actual profile requires it; no second receipt store, blanket bypass of validation, or unconditional historical disclosure. LOC/days unknown until owner feature and selected transport profile are known.

**Smallest falsifier:** commit a synthetic start and drop response, tighten a non-security admission limit or upgrade validation, retry same scoped key/fingerprint within receipt horizon: an authorized reader receives retained admission/unknown or explicit reconciliation, not a false claim of never having started; no second provider effect. Changed payload conflicts, new key subject to new limit, revoked reader receives no unauthorized historical result and no new execution; test tombstone expiry according to declared horizon. Prerequisites: owner command contract, synthetic side-effect counter, safe disposable fault fixture, distinct current read vs execution authority. Two self-critique passes; independent review pending.


## NATS interest withdrawal, topology recovery and policy refresh — 2026-12-14 UTC

Scope: existing catalog item 49 (NATS/JetStream reference infrastructure), not a product competitor ranking. Research main at [7817b6bb](https://github.com/agent-teams-ai/engineering-research/commit/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7); owner main at [f57a851a](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/f57a851a59c4a0459401e0abbd5537963a687b8b); upstream main inspected at [1d46c491](https://github.com/nats-io/nats-server/commit/1d46c4915de5fbed38993454baa9f0d9e9cca09d). Existing [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/architecture/eventing-and-reliability.md#L412-L560) is accepted; this section does not change it. Release context: [NATS release list](https://github.com/nats-io/nats-server/releases) includes v2.15.3 and v2.15.4-RC.2 / v2.14.11-RC.2; no release containing the three repairs established. No independent broker execution, production access or qualification. Scores below are conditional ordinal engineering judgments for the named alternative, not probabilities, measured reliability or approval. LOC/days unknown until selected profile/fixture is identified.

### Catalog 49 / E2, E4 — survivor routing is not established by local subscriber health

**Status: already covered/prove; open qualification question for a selected routed profile. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before topology and public outcome semantics freeze; conditional P0 if accepted work can lose progress without reconciliation.

**Report:** [#9006](https://github.com/nats-io/nats-server/issues/9006) describes v2.15.3, three EKS servers and a leaf cluster: a departing queue subscriber can race unsubscribe against connection close, leaving a locally responsive survivor while routed requests return no responders. Reporter supplied positive/negative repeated-run observations; flushing before close, waiting for drain, and close-only controls reportedly did not reproduce in those runs. These are not fleet probabilities. Core queue request/reply availability is affected; neither JetStream durable message loss nor a product failure is demonstrated.

**Source/patch/tests inspected:** current [client.go](https://github.com/nats-io/nats-server/blob/1d46c4915de5fbed38993454baa9f0d9e9cca09d/server/client.go#L3625-L3682) unsubscribe path updates remote interest after attempting removal, without a returned success indicator. Open [#9008](https://github.com/nats-io/nats-server/pull/9008), exact [candidate c54024c5](https://github.com/nats-io/nats-server/commit/c54024c5baeb8552f457375789746eccb18ca4d3), changes client and leaf-node paths to gate interest withdrawal on actual removal and skip already closed subscriptions; routes and leaf-node tests exercise surviving interest and request progress. Upstream [review](https://github.com/nats-io/nats-server/pull/9008#discussion_r4885559048) raises a distinct cleanup concern for closed internal account clients if the close flag suppresses their explicit unsubscribe during restore. It is a review hypothesis, not independently reproduced. No merged fix established.

**Critique 1 (diagnosis):** double subtraction explains the reported topology-specific symptom, not all no-responder errors. Clean-drain counterevidence matters but abrupt disconnect remains relevant. Review the candidate cleanup path separately; fixing counting is not proof of safe teardown.

**Critique 2 (fit/necessity):** A: keep owner-local durable command/receipt, accepted JetStream shared durable pull consumer with transactional inbox, selected Dapr/gRPC private RPC, and disposable Core wakeups only if loss is permitted (U9/N8/C2: strong fit, depends on concrete adapter/failover and bounded reconciliation, small qualification witness). B: use Core queue RPC for durable commands (U3/N3/C4: lacks durable acceptance by itself, would need extra recovery semantics and coupling; reject). A does not require changing broker or product schema. Late change exposure is topology plus public distinction between accepted work and transport availability, not a new subscription registry.

**Smallest falsifier:** disposable selected broker topology with two handler replicas; accept a durable command, interrupt one connection during delivery/teardown, verify eventual owner receipt and exactly one committed semantic effect (not exactly one delivery). A lost optional wakeup/no-responder response must not erase acceptance or authorize a second effect. Normal drain as positive control; actual route/leaf test only if that topology is supported. Prerequisites: selected deployment and adapter, durable owner receipt/inbox, explicit reconciliation deadline; separate transport availability from authority.

### Catalog 49 / C2, C3, E4 — bounded index step is not bounded topology recovery

**Status: already covered/prove; open targeted operational qualification question. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before topology/operational lifecycle freeze; conditional P0 only for an offered independent-progress guarantee.

**Report:** [#9027](https://github.com/nats-io/nats-server/issues/9027) describes v2.15.3 R3 stream with 5.4M messages, 11.4GB, 4M subjects and 110 sources; adding a narrow-filter source reportedly took 76–101 seconds per node, with CONSUMER.INFO delayed up to 89 seconds. No data loss shown. The existing cardinality guard protects broad wildcard traversal, but may force full backward block scanning for narrow high-cardinality cases.

**Source/patch/tests inspected:** [filestore.go at current main](https://github.com/nats-io/nats-server/blob/1d46c4915de5fbed38993454baa9f0d9e9cca09d/server/filestore.go#L3867-L3904) disables skip for wildcard scans above the cardinality threshold. Open [#9033](https://github.com/nats-io/nats-server/pull/9033), [candidate 44ec3a61](https://github.com/nats-io/nats-server/commit/44ec3a6151042cc2d093dfeb95f9809d8e73606c), four patches: filestore and subject-tree implementation/tests. Revised traversal budget is 4096 inspected nodes for high cardinality, not merely successful matches; budget exhaustion falls back to block-by-block traversal, while a narrow no-match prefix may skip. Earlier [review of 0109f6c](https://github.com/nats-io/nats-server/pull/9033#discussion_r4906705580) identified a zero-match traversal gap; revised code/tests address that local mechanism. Per-call bound is not an end-to-end recovery bound, fallback can still visit many blocks. No independent R3 latency/recovery test or released repair established.

**Critique 1:** the observed API delay and source-add workload are specific; no proof of global deadlock, lost commands or a universal cardinality limit. Earlier guard was defensible for broad scans. A narrow unit witness cannot establish independent progress or fairness under real replicated recovery.

**Critique 2:** A: preserve accepted [topology management](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/architecture/eventing-and-reliability.md#L618-L657), bounded operational deadlines, truthful incomplete reconciliation, and owner-local durable work (U9/N8/C2: already aligned, requires representative workload proof). B: restrict/defer live high-cardinality source additions, use a controlled maintenance/versioned replacement where necessary (U8/N8/C3: safer restricted capability at the cost of operational coordination). Prefer A with B only for unsupported changes; do not invent a broker, topology manager or mandatory global gate. Late exposure: operator-facing lifecycle, topology ownership and whether a synchronous timeout can imply failure.

**Smallest falsifier:** in a disposable pinned selected profile, populate representative cardinality and retained records; perform an actually supported additive topology change while unrelated delivery and control operations run. Check the declared deadline/explicit incomplete outcome, recoverable accepted intents, no false EOF or skipped matching records; interrupt and reconcile the topology change. Prerequisites: supported change and declared progress/deadline contract. If source addition is not selected, defer that exact feature witness rather than broaden scope.

### Catalog 49 / E3, S1, S2 — superseded refresh cannot restore authority or discard enforcement obligations

**Status: already covered/prove for product authority; open broker-profile qualification. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing revocation and authority-generation semantics; conditional P0 before offering sensitive-operation revocation guarantees.

**Report:** [#9029](https://github.com/nats-io/nats-server/issues/9029), closed, describes an overlapping refresh on 2.16.0-dev (pre-#9023 main 398dbe2) where older late completion could overwrite newer revocation state. The reported witness is user revocation; do not extrapolate to every default permission or release.

**Source/patch/tests inspected:** merged [#9031](https://github.com/nats-io/nats-server/pull/9031), [candidate e9da75b1](https://github.com/nats-io/nats-server/commit/e9da75b15671b27c98eed216f922734d903a5fa9), [merge/current main 1d46c491](https://github.com/nats-io/nats-server/commit/1d46c4915de5fbed38993454baa9f0d9e9cca09d). Five changed paths retrieved; inspected core accounts changes, reload/server changes, lock-order notes and selected added JWT test assertions. [accounts.go](https://github.com/nats-io/nats-server/blob/1d46c4915de5fbed38993454baa9f0d9e9cca09d/server/accounts.go#L3779-L3875) increments a claim generation under lock, applies revocation/bearer changes early, rejects strictly older issued-at claims when current token remains trusted. Late completion checks generation and pending enforcement obligations; winning update preserves necessary signer eviction/export invalidation work. Added assertions cover overlapping update/reload and retained enforcement. Equal issued-at is not globally causally ordered; generation is process-local admission order, not a cluster-wide authorization revision. No evidence of atomic visibility of every permission or cross-replica qualification. First released repair not established.

**Critique 1:** merging the fix is useful evidence but not independent reproduction, proof of all revocation paths or a globally linearizable policy service. Retaining enforcement while discarding obsolete refresh results is a different guarantee from rejecting stale state publication.

**Critique 2:** existing open [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L208-L226) separates authority source, projection and freshness; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L169-L197) requires final preflight and acknowledges the remaining race with an external target. Actual active [Orchestrator #100](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/100/files), exact head [7b86098e](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e): inspected create-activity-api and authority-snapshot test patches (two of eight changed files). Contracted caller inputs are cloned/narrowed and held stable across pending authorization; the gated test mutates the original input, not the provider's authority state. It does not prove refresh/revocation races. A: keep feature-owned current authority checks, source/projection distinction and retained enforcement/reconciliation (U9/N9/C2: high fit for the declared check boundary; small targeted witness, conditional on owner implementation). B: serialize full refresh across dependency lookups (U6/N6/C4: simple ordering locally but deadlock and liveness risk across owners; upstream explicitly releases lock for dependency work). Prefer A; no global policy sequencer, new protocol fields or additional service. Late exposure: authority revision, public revocation semantics and asynchronous lifecycle obligations.

**Smallest falsifier:** isolated synthetic authority provider, pause an older refresh, commit a newer revocation, release older refresh; once source revocation is visible at the declared sensitive-action check, stale result cannot reauthorize the action, and required enforcement is not dropped. Already-admitted external effects reconcile under the existing receipt; no zero-window revocation claim. Test broker ACL behavior separately only if that claim profile is selected; broker permissions are not product authority. Prerequisites: selected authority profile, explicit freshness and check boundary, controlled dependency gate, observable pending enforcement.

**Batch review:** author diagnosis/counterevidence and necessity/proportionality passes completed for each above; independent review pending. Initial screen: 24 reports across NATS, Temporal, OpenHands SDK and Conductor OSS. Temporal #13731/#13800/#13833 already routed in this study, not duplicated; OpenHands #7555/#7550/#7545 deferred for deeper patch/owner verification. Conductor #2021 previously corrected after upstream retracted causal production OOM attribution. No board-score update, product decision, new gate, implementation or old Desktop/migration work.


## Result admission and journal lookup — Restate 2026-12-14 UTC

### Catalog 25 / E1, E2, E5, M5 — rejected result is not evidence of an absent effect

**Status:** already covered/prove for the owner safety model; open acceptance question for selected result limits. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 before publishing result/recovery contracts; conditional P0 for repeated irreversible effects. Late exposure: persisted operation identity, receipt semantics, admission/restore compatibility.

**Report:** [Restate #6266](https://github.com/restatedev/restate/issues/6266), open, reports single-node 1.8.1 / TS SDK 1.18.4: oversized result of a closure performing an external file write is rejected before completion reaches the journal; replay repeats the write. Controls below limit complete once. [Upstream discussion, Dec 14](https://github.com/restatedev/restate/issues/6266#issuecomment-7701051758) reports separate upstream reproduction: four writes in eight seconds on 1.8.1 versus one and paused on 1.8.2-rc.2; with the kill policy, the invocation was marked failed after one write in one tested case. Upstream-reported execution, not independently reproduced here.

**Source/tests inspected:** [1.8.1 error classifier](https://github.com/restatedev/restate/blob/20efb1b83a39b8227451e531c366e067588ae9ee/crates/invoker-impl/src/error.rs#L225-L231) defaults to transient. [Merged #6016](https://github.com/restatedev/restate/pull/6016/files), head [49acd879](https://github.com/restatedev/restate/commit/49acd87908f5fb56be76731ba16adbecd184cb01), merge [69c7e0c5](https://github.com/restatedev/restate/commit/69c7e0c56e247920ce2a3c69ea4c8e05bfb28056), seven changed paths retrieved and relevant changes inspected; earlier [dc09481a](https://github.com/restatedev/restate/commit/dc09481a413e07f8a30e59cca7e93b82c390ffb7) also inspected. Error patch makes Encoder(MessageSizeLimit) non-transient; test retains transient pool exhaustion and ContentTooLarge. Worker/bifrost/connect changes derive read floor from accepted record envelope; storage test writes largest accepted input, verifies rejection with smaller read budget and successful equality with configured floor. Storage fixture, not full invocation replay. [v1.8.2-rc.2](https://github.com/restatedev/restate/releases/tag/v1.8.2-rc.2) is a pre-release dated Dec 8; discussion confirms scoped repair there, stable 1.8.2 not verified. Manual resume of paused invocation lacking journal completion may still repeat the effect (upstream warning, not tested in discussion). Read floor derived from current configuration does not prove readability of historic larger entries after configuration shrink.

**Critique 1:** deterministic size refusal versus transient pressure says nothing conclusive about external effect. Raising cap cannot close crash/ACK window; neither failure nor pause makes replay safe. Separate input admission before dispatch from result rejection after dispatch. No arbitrary data loss, current main defect or exactly-once claim.

**Critique 2:** current Orchestrator main [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#candidate-execution-semantics) keeps possible external effects in reconciliation; [OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-013-partial-failure-and-compensation.md#remaining-product-decisions) forbids blind retry and preserves successor uncertainty. A: retain feature-owned intent/receipt and reconcile-first on post-dispatch result refusal, with existing supported result/reference limits and compatible read/write envelope (U9/N8/C2: strong fit, depends on target evidence and bounded storage; narrow owner witness). B: retry/resume on generic encoding failure (U3/N3/C1: cheap, risks duplicate effect). C: restrict unsupported large-result profiles before dispatch where limit can be established (U8/N8/C2: bounded subset, cannot predict every response). Prefer A/C, reject B for non-idempotent actions. No new receipt owner, store or field; LOC not estimated without exact implementation. **Smallest falsifier:** fake external counter increments once, deterministic result rejection before completion durable; restart, automatic retry and explicit resume must not repeat uncertain non-idempotent effect and must retain truthful unknown/reconciled evidence. Control: accepted boundary-size result readable after restart; if shrink supported, retain readability or reject unsafe shrink. Prerequisites: selected adapter limits, receipt/recovery boundary and synthetic observable target.

### Catalog 25 / C5, D4 — small result cardinality is not a bound on journal scan work

**Status:** open question needing targeted research; reference refinement of existing bounded observation research, not a new product architecture finding ID. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 before committing large-history query guarantees; late exposure: indexing, read topology and published observation semantics.

**Report:** [Restate #6264](https://github.com/restatedev/restate/issues/6264), open, preview 1.8.2-rc.2-20261208, indexes off, 64 MB configured pool, parallelism 1, 74,400 entries/103 MB entry JSON. Scalar subquery selecting one invocation returns 62 entries in V1 but V2 builds full journal hash join and exhausts query memory. Literal ID and UI path reportedly unaffected; no execution failure or tenant leak established. [Maintainer acknowledgment](https://github.com/restatedev/restate/issues/6264#issuecomment-7694058633) not proof of repair.

**Source/patch/tests inspected:** open [#6290](https://github.com/restatedev/restate/pull/6290/files), exact head [1ca2dd52](https://github.com/restatedev/restate/commit/1ca2dd524e69f113374a62febbb25d1215bb5a3b). Four paths: journal provider adds Large row estimate (not measured cardinality), selection drops standalone literal TRUE (keeps FALSE, NULL, compound predicates), scanner observation and shard join test. Fixture asserts three rows read at parallelism 1/4, single/all owner plans, equality/IN, with 5000 unrelated 8 KiB names beside selected ID. Control with dynamic filters off reads 80 baseline rows before extra entries. Test checks read count, not universal memory bounds or arbitrary predicates. [Maintainer comment](https://github.com/restatedev/restate/pull/6290#issuecomment-7702425872) calls approach temporary/surgical; broader #6291 not inspected. No merged/released repair or independent execution established.

**Critique 1:** experimental SQL planner is not our fixed API; row estimate heuristic may fail for other distributions, and filtering must preserve authorization. Literal ID may suffice. **Critique 2:** active [Orchestrator #100](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/100/files), head [7b86098e](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e), two of eight patches inspected: create-activity-api narrows fields and authorizes before store list/feed; state-codec adds Map/Set over history/items and checks feed facts against history. Integrity checks useful; page size alone cannot bound validation. This refines previous observation history research, not a proven production OOM or reason to duplicate owner proposal. A: retain scoped authorized API, prove declared history/resource envelope (U9/N8/C2: targeted measurement, no rewrite). B: if measured envelope requires, owner-local indexed bounded projection preserving integrity (U8/N8/C5: schema/recovery complexity, no adoption/LOC estimate). C: defer general SQL if not selected (U9/N9/C1: avoids unrelated engine). Prefer A/C, B only if evidence warrants. **Smallest falsifier:** fixed authorized read for one run and fixed small page, grow retained history for that run and separately unrelated records; measure rows/bytes and resource use against owner-declared limits, preserve order, visibility, cursor continuity, include denied control. Prerequisites: supported query/profile and representative pinned storage fixture.

**Batch review:** two author critique passes completed, independent review pending. Screened 19 returned reports across Dapr (2), Temporal (5), Restate (6), Paradev (6). Temporal #13800/#13833 already covered; Dapr #11310 is an open proposal, no linked repair located in bounded search; legacy default-capacity interpretation needs further work. No board score, product decision, production change, independent execution or qualification. Existing research #76 reused. Main advanced during read: current main 7817b6bb1383bf7b6ae0809d13a2777ef069b0b7, target study/methodology/watchlist blobs unchanged versus 8b686ebb831c659d1d4cbbe20697495cafd0e476. Owner main f57a851a59c4a0459401e0abbd5537963a687b8b. Old Desktop/migration excluded.


## Actor save authority and orphaned affinity work -- Dapr (2026-12-14 UTC)

Catalog **24** (Dapr actors), E1/E2/E3/E4/C2; no new finding ID or board score. Two distinct guarantees: the authority to mutate durable state and progress of an already registered but undelivered dispatch. Open-source runtime master [5d28ef82](https://github.com/dapr/dapr/tree/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4), durabletask-go as selected by its [go.mod](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/go.mod) [3d8748f9](https://github.com/dapr/durabletask-go/tree/3d8748f979ac4168f5e2e6b7350065174bb14e73); not a Dapr release or fleet qualification.

### Activation-local ETags are not durable mutation authority

**Status: already covered/prove, with open qualification question; Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing durable mutation/attempt identity, conditional P0 before promising no lost acknowledged progress. Late change would affect state schema and adapter contracts, not just reconnect tuning.

**Reported evidence:** [Dapr #10998](https://github.com/dapr/dapr/issues/10998) (open) describes old app call surviving a sidecar restart and overwriting a newer save; [#11224](https://github.com/dapr/dapr/issues/11224) reports a half-open standalone placement stream on 1.17.18 (different scheduler-served path already addressed by #10572). [Contributor's December 13 Antithesis report](https://github.com/dapr/dapr/issues/10998#issuecomment-7665137162) reports seven incidents (four dual activations, three late writes) with Postgres; the two checked properties failed 61 and 44 times before the candidate and zero times in a run with it. These are counts of reported property failures, not independent runs, probabilities or measured SLA. A separate [discussion](https://github.com/dapr/dapr/issues/10998#issuecomment-7082068910) notes that a store/topology may not guarantee atomic conditional batches and that conflict after a lost ACK cannot identify the first attempt's outcome.

**Source/test inspection:** current [state.go](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/pkg/actors/state/state.go#L198-L259) builds operations after hosted check and calls store.Multi through component retry policy. Internal reads do carry ETag in response structs; this does not establish SDK round-trip enforcement. Open [#11316](https://github.com/dapr/dapr/pull/11316/files), exact [2803776d](https://github.com/ggiorgis1/dapr/tree/2803776de0e5979a4abfe4b996d5283732f138bb), all seven patches inspected: state/target/table wiring, mutex-protected per-activation ETag map, fake lookup and one sequential fake-store regression (A writes twice, B writes newer, A stale write refused, A reads again and can write). No merged/released repair established; SDK-facing #10772 not inspected in this batch. [Candidate state.go](https://github.com/ggiorgis1/dapr/blob/2803776de0e5979a4abfe4b996d5283732f138bb/pkg/actors/state/state.go#L235-L313) attaches ETags only to seen keys; failed post-commit BulkGet forgets keys, allowing later unconditional mutation. Even successful separate refresh can see B's newer ETag without A's app seeing B's value; A may then submit stale cached state with that ETag. This is a conditional source inference, not an observed additional incident. No independent run. Candidate explicitly excludes internal workflow actor types and depends on actual atomic ETag enforcement.

**Critique 1:** reconnect/placement and per-activation serialization are useful, and the candidate improves the seen-key case. Neither proves durable generation ownership, create-only identity, cross-key invariants or outcome of a lost acknowledgement. The fake test deliberately permits A after reread; it does not establish that a revoked owner stays revoked. Different store features and deployment profiles matter.
**Critique 2:** retain existing [Runtime S2 OperationStore](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L247-L290) and [Orchestrator OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-013-partial-failure-and-compensation.md#L46-L86). S2 explicitly uses locked current row, previous revision predicate, matching attempt for append/terminal, no automatic adapter retry; positive readback is observation not dispatch. A: retain owner-local revision/attempt/receipt checks and prove on declared PostgreSQL profile (U9/N8/C2: strong documented fit, actual cross-boot qualification missing, focused witness). B: transparently infer concurrency token from a process-local cache/readback (U4/N4/C3: useful for weaker last-write-wins compatibility but cannot establish durable authority, extra reads and recovery ambiguity; reject for this guarantee). No new distributed lock or schema proposal. **Smallest falsifier:** A reads revision r; B advances/commits r+1 after ownership transfer; A's late mutation and retry after lost ACK must not overwrite B, including failed readback; retain original receipt and distinguish definitely rejected from unknown. Control: authorized current attempt can progress. Prerequisites: selected owner store and exact attempt/authority contract; no work on paused Runtime authorized.

### A buffered dispatch must have a settlement owner when its connection dies

**Status: already covered/prove, conditional profile-specific question; Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing custody/queue boundary, P0 before promising recovery of every accepted dispatch. Late change would affect dispatch identity, queue topology and cancellation receipts.

**Reported and historical fix:** merged [durabletask-go #129](https://github.com/dapr/durabletask-go/pull/129/files) (2026-08-26, [merge 18cd4b5a](https://github.com/dapr/durabletask-go/commit/18cd4b5a26a5d53f127a12dd7aa2d496314f3de6), head [2f20035c](https://github.com/JoshVanL/durabletask-go/tree/2f20035c3fdc0b81dfd76611d45011e61c1ae179)). Contributor describes clientchurn integration stall: work in affinity channel before stream ID stamp was omitted from disconnect cleanup, leaving a live waiter/turn lock. No separate original issue or first release verified; PR is original report. Actual executor and stateful patches use send lock to serialize producer admission/close, drain never-sent items to shared queue or cancel for retry, protect queue close, and retain cancellation failures; not the PR description's two timed drains. Regression source inspected: direct tests cover shared queue, full queue, closed/shutdown, transient cancel and superseded entries; stream fake test asserts at least one parked item reaches survivor and dead buffer empties, not all effects settle. Other two changed paths are formatting/whitespace. Upstream discussion raised [non-atomic token check](https://github.com/dapr/durabletask-go/pull/129#discussion_r3855495060) and [persistent cancellation error](https://github.com/dapr/durabletask-go/pull/129#discussion_r3861897884); a later reply says rechecked, not a reproduction. [Dapr-selected dependency source](https://github.com/dapr/durabletask-go/blob/3d8748f979ac4168f5e2e6b7350065174bb14e73/backend/executor_stateful.go#L147-L230) and [current main](https://github.com/dapr/durabletask-go/blob/780848ffa3ac63ae1c56814c45cfa76e46d6ef47/backend/executor_stateful.go#L147-L230) retain the drain and use isLatest checks, instance-only CancelWorkflowTask with background context and capped retry delay, not a bounded number of attempts. Whether caller serialization/backend teardown excludes replacement or permanent failure is not established; no observed current regression or released version inferred. No tests independently executed.

**Critique 1:** affinity is valuable for stateful history; never-sent buffering is different from sent/unknown effects. The lock removes the post-drain send race; tests cover several cases, not universal exactly-once or shutdown under persistent error. An in-memory handoff can be safe when a durable owner can reconstruct work; not every transient buffer needs persistence.
**Critique 2:** retain owner-local S2 admission/claim/cleanup and existing OD-013; affinity is optional scheduling, not authority. Actual paused Runtime [#273](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) at [b0f235b2](https://github.com/agent-teams-ai/agent-runtime/commit/b0f235b20de215a236a09c5fad1c156c5be9314d), targeted worker and test patches inspect B same/changed attempt against A's claim and Host-boot proof, checking original durable claim unchanged. Separate [#260](https://github.com/agent-teams-ai/agent-runtime/pull/260/files) at [0f9dfe3f](https://github.com/agent-teams-ai/agent-runtime/commit/0f9dfe3fa45d548c4560999b30981ebb8e342009), scoped test patches deliberately retain M08 RED for cross-boot UNKNOWN egress; neither proves full queue teardown or product qualification. A: keep owner receipt and reconstruct only provably undelivered work, preserve ambiguous dispatch and cleanup debt (U9/N8/C2: reuse documented boundary, small targeted fixture, profile-specific proof missing). B: add independent authoritative per-stream durable queue (U5/N6/C6: duplication/ordering/recovery burden without demonstrated need; defer); simplest no-affinity dispatch if not required avoids the specific affinity buffer (U8/N8/C1 for that narrow profile, does not remove ordinary disconnect ambiguity). **Smallest falsifier:** register accepted work, block one worker before delivery, disconnect with another worker available; separately full shared queue plus transient cleanup error; verify accepted identity settles or remains durably reconcilable, never silently disappears, successor is not cancelled by old cleanup, unrelated control progresses. Separate sent/unknown control must not replay an external action. Prerequisites: actual selected queue/owner adapter, bounded shutdown/profile, explicit distinction between unsent and unknown. No new queue, protocol field or implementation authorization.

**Batch review:** two author critique passes; independent review pending. Initial issue screen 20 returned candidates (Dapr 8, Conductor OSS 6, Paradev 6), followed by capacity proposal #11310 and targeted fixes. #11310 remains an open proposal with no linked capacity implementation established; mixed legacy defaults and omitted capacity semantics unresolved. Conductor alias #2021 already covered; other screened reports deferred without source audit. Engineering Research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/tree/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7), existing thematic #76 prior head [8183070d](https://github.com/agent-teams-ai/engineering-research/tree/8183070dad67e8e33106a9c642cceb38ed9b3c4f), owner main pins above. No board score, production change, new product proposal, independent execution or qualification. Runtime pause, old Desktop and migration exclusions preserved.

## Successor-run replay and failure pacing — Temporal 2026-12-14 UTC

Existing industry catalog 27 / K09, E1/E2/E3/E4/C2. Self-hosted server reference only, not Temporal Cloud or Agent Teams qualification. Both reports use a development build based on fd193d32e, tested at a521219f1 with two local compatibility commits; these shortened reporter refs are not independently inspected. Current inspected upstream main [196a3b98](https://github.com/temporalio/temporal/commit/196a3b98251a45c16ca567217b0551cc7cfb7ed8). No matched fixing PR found in bounded issue-number search; no issue comments returned for either report, no first affected/fixed release or independent execution established.

### Replay identity must not move with the current execution pointer

**Status: already covered/prove at owner command boundary; open for the selected adapter's rollover semantics. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1, conditional P0 for duplicate irreversible actions or cancellation of an unrelated successor. Late cost: durable command namespace, retention, lifecycle and published receipt semantics.

**Evidence / diagnosis critique:** [#13917](https://github.com/temporalio/temporal/issues/13917) reports a same-request-ID signal deduplicated while the original Run is current but recorded once in each of two histories after Continue-As-New, without pinning Run ID; Workflow Retry and other API effects are separately reported, not independently source-confirmed here. [Signal path L32–61, 95–110](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/api/signalworkflow/api.go#L32-L61) resolves the requested execution, tests that mutable state's request ID, then [records signal](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/api/signalworkflow/api.go#L95-L110). [Mutable state L2755–2772](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/mutable_state_impl.go#L2755-L2772) checks the CHASM incoming-signal map when enabled and falls back to the local set; [L2794–2811](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/mutable_state_impl.go#L2794-L2811) writes local IDs or delegates to CHASM. [Successor start L3185–3240](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/mutable_state_impl.go#L3185-L3240) constructs a new start request and does not explicitly transfer the signal set in this range. This supports a run-scoped lookup hypothesis; not an exhaustive audit of CHASM/replication/retention or proof of all APIs. Targeting the current run is useful for genuinely new input; a repeated delivery must be distinguished from a newly authorized current-target command.

Historical merged [#11968](https://github.com/temporalio/temporal/pull/11968/files), head [3766f2e3](https://github.com/temporalio/temporal/commit/3766f2e33362d34d958bd5d4a37a1823273a01a6), two selected patches inspected (signal_with_start_workflow.go and tests/signal_workflow_test.go): dedup checks current lease's request ID before creating and tests the just-closed execution. That is not a successor-run regression. Merged [#12309](https://github.com/temporalio/temporal/pull/12309/files), head [5963c8fd](https://github.com/temporalio/temporal/commit/5963c8fd17642b600b74c40cc4b948787477215a), selected Starter and workflow functional-test patches inspected: opt-in StartWorkflowExecution derives a run ID from namespace/workflow/archetype/request/cluster, handles existing run conflict, and tests a multi-writer gap including successor remains running. SignalWithStart and Update-with-Start excluded from this patch's stated scope. Deterministic creation identity helps start retries but is not proof of cross-run signal delivery dedup, payload conflict validation, retention beyond the row lifetime, or cross-cluster identity. No upstream tests run.

**Necessity critique:** current [Runtime S2 L247–290](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L247-L290) already uses tenant/project/commandId uniqueness, fingerprint comparison, readback distinct from execution authority, revision and attempt fences. Current [Orchestrator OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L195-L218) retains identity and debit on replay. Actual open [#176](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176/files) head [0d4070db](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/0d4070db5ddb11b1a932053c32de24a12babb707), OD-033 and OD-049 file patches inspected: explicitly preserve original identity/debit on wait rollover and keep occurrence distinct from admitted Work; prose, not qualified implementation. A — retain existing scoped receipt owner across technical rollover, current authorization and explicit retention horizon (U9/N8/C2: fits existing contract, adapter proof missing). B — rely on provider-derived run creation ID or current-run dedup alone (U4/N5/C2: simpler adapter but insufficient for cross-run mutation scope; reject as sole product authority). Narrowest initial profile pins target incarnation and rejects unsupported cross-run continuation rather than retarget stale intent (U8/N8/C1, conditional on supported user semantics; still needs original receipt readback). **Falsifier:** accept synthetic command A, suppress acknowledgement, rotate technical execution to B, replay same command/fingerprint, verify original disposition or explicit uncertainty and zero new successor action/debit; changed payload under A conflicts, fresh authorized command B works; late cancellation of A must not cancel B if the contract targets A. Prerequisites: owner retention horizon, exact command target scope, selected adapter and disposable rollover fixture. No global dedup store or product decision.

### Buffered information is not proof of successful progress or renewed retry allowance

**Status: already covered/prove for the enclosing causal budget; open for selected Temporal adapter retry pacing. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 for queue progress and bounded resource consumption, conditional P0 only if a supported workload can bypass enforced safety/resource limits. Late cost: durable failure accounting, scheduler/continuation ownership, budget contract.

**Evidence / diagnosis critique:** [#13916](https://github.com/temporalio/temporal/issues/13916) reports 218 recorded WorkflowTaskFailed history events in 10 seconds with buffered events, vs one recorded event and attempt reaching 4 without them. These are history counts, not measured attempts, worker saturation, provider calls or spend; transient retries may be omitted. [Workflow task scheduler L324–359](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/workflow_task_state_machine.go#L324-L359) sets attempt=1 to flush buffers and avoid invalid event IDs; [mutable state L2640–2642](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/mutable_state_impl.go#L2640-L2642) uses attempt>1 for transient classification. [L1072–1108](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/workflow_task_state_machine.go#L1072-L1108) tracks AttemptsSinceLastSuccess separately for reported problems. [L1498–1509](https://github.com/temporalio/temporal/blob/196a3b98251a45c16ca567217b0551cc7cfb7ed8/service/history/workflow/workflow_task_state_machine.go#L1498-L1509) computes a start-to-close timeout using the attempt; this is not by itself proof of the whole dispatch-delay path. The exact worker/matching pacing has not been traced to completion; immediate retry is reporter evidence, consistent with loss of the transient attempt count. Merged [#8769](https://github.com/temporalio/temporal/pull/8769/files), head [e9fee016](https://github.com/temporalio/temporal/commit/e9fee016e6875ad8a88d4dd2f327137f50365585), actual workflow-task-state-machine and reported-problems test patches inspected: preserve separate failure counter and assert search attribute survives self-signal/panic. They do not assert elapsed retry pacing or finite resource consumption. [Vendor task docs](https://docs.temporal.io/tasks), observed 2026-12-14, distinguish automatic infrastructure task retries from business workflow retries. Counterevidence: fresh relevant input may change eligibility; retaining a blanket delay for Stop or legitimate new information would harm liveness. Do not remove buffer flush or simply substitute the new counter into event numbering. No release or independent timing test verified.

**Necessity critique:** current [OD-033 L195–218, L248–270](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L195-L218) preserves original debit and enclosing Run budget on retry; [causal progress constraints](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L248-L270) require progress witness and remaining budget. Actual #176 OD-033 patch at 0d4070db explicitly distinguishes new substantive failure/correction from repeated assessment and says a new revision/native objective/repeated report cannot by itself renew quota. Open decision, not selected scheduler. A — retain owner-enforced causal allowance and explicit retry/hold disposition, leave technical event indexing to adapter; prove independent control-path progress (U9/N8/C2: no second scheduler, existing semantics, actual pacing unknown). B — add an independent generalized retry scheduler (U4/N5/C6: duplicates time/ownership and reconciliation; defer/reject absent demonstrated gap). Simplest profile with no automatic provider retry for failed action and explicit owner reconsideration is U8/N8/C1 where acceptable, but cannot suppress engine-internal retries or guarantee shared queue progress by itself. **Falsifier:** deterministic synthetic repeated failure, interleave relevant input on each iteration without a successful task, then restart and deliver Stop plus an unrelated healthy task. Check actual dispatch count/timing under declared profile, unchanged remaining causal allowance on duplicate delivery, no new unauthorized action, retained accepted input and control progress; fresh substantive correction may trigger only permitted reconsideration. No fixed threshold or SLO invented. Prerequisites: actual chosen retry policy, bounded fixture and observed counters including transient attempts, not merely history event counts.

**Batch review:** 21 issue rows screened across Temporal (6), Dapr (4), Conductor OSS (5) and Paradev (6); Netflix historical repo query returned zero. Two distinct Temporal findings advanced; six selected upstream file patches and two owner #176 patches inspected, not entire historical PRs. Dapr [#11321](https://github.com/dapr/dapr/issues/11321) was source-inspected at [5d28ef82 subscription L207–252](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/pkg/runtime/subscription/subscription.go#L207-L252): wraps raw broker bytes. [Versioned v1.20 documentation](https://v1-20.docs.dapr.io/developing-applications/building-blocks/pubsub/pubsub-raw/) explicitly documents wrapping on subscription (observed 2026-12-14), so reject classifying it as a verified compatibility defect or creating another product proposal. Dapr #11310 remains capacity/legacy SDK question; Conductor #2009/#2021 already recorded. Research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/tree/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7) same registered document blob as existing #76 base; previous unmerged [#76 head 103be11c](https://github.com/agent-teams-ai/engineering-research/tree/103be11ceb460e0d03a29819660ca79453ae329f). Both author critiques above; independent review and profile tests pending. Zero production LOC, future production/test effort unestimated until selected profile. No new IDs, engine, schema, mandatory gates, product change, migration, or qualification.


## Queue visibility, execution authority and worker capacity — 2026-12-14 UTC

Bounded reference-infrastructure review, not a new product comparison. Conductor OSS is the workflow engine, not the commercial coding-agent Conductor; no OpenCloud identity assumed. Existing catalog and criterion IDs only.

### Catalog 47 / MR-17, E2/E3/E4/C2 — reservation success is not invocation ownership

**Status: already covered/prove for the existing durable claim and reconciliation contract. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing dispatch and recovery contracts; conditional P0 where duplicate paid or irreversible effects are offered as protected. Late change would affect command/attempt identity, queue-to-operation settlement and downstream effect ownership, not merely timeout configuration.

**Evidence and diagnosis critique.** [Conductor OSS #202](https://github.com/conductor-oss/conductor/issues/202) reports duplicate children on 3.20.0 with PostgreSQL, Dynoqueues and Redis lock; [2025 follow-up](https://github.com/conductor-oss/conductor/issues/202#issuecomment-2757462481) identifies ACK-before-settlement. [#1321](https://github.com/conductor-oss/conductor/issues/1321) reports eight billed generations for four intended turns on SQLite, main c2439b7e6 / 3.32.0-rc.7; these are reporter logs, not our billing measurement. [Upstream contributor mp-orkes's correction](https://github.com/conductor-oss/conductor/issues/1321#issuecomment-5059859536) attributes requeue to repair/sweeper rather than just expiration of the unack window. Merged [#1369](https://github.com/conductor-oss/conductor/pull/1369/files), exact head [20e05189](https://github.com/conductor-oss/conductor/commit/20e051897b55cb6630180efb327ff50c030f472b): selected worker/executor and executor-test hunks inspected; removes poll ACK, reserves visibility and records start before invocation; mock test checks the reservation call. Counterexample [#1615](https://github.com/conductor-oss/conductor/issues/1615) reports one missing child in a roughly 80-child fan-out on 3.32.0, timeout after an hour; proposed crash/transient failure is not established by customer logs. Merged [#1655](https://github.com/conductor-oss/conductor/pull/1655/files), head [676b9bea](https://github.com/conductor-oss/conductor/commit/676b9beac1961e5fa125e34cdc027f1095960773), both patches inspected: retries SCHEDULED SUB_WORKFLOW even past timeout, shortens its reservation, tests mock start and assert 2s reserve with 1s fixture callback, not actual child creation under concurrent crash. [Upstream approving review](https://github.com/conductor-oss/conductor/pull/1655#pullrequestreview-5298710045) reports both new tests failing with the fix reverted and 24 passing when restored on Java 21; the reviewer also reasons that deterministic child identity and its lock serialize overlapping starts. This is upstream-reported execution/reasoning, not our independent reproduction or proof of every rerun path. The [v3.33.0 tagged source at 14888041 L164–175](https://github.com/conductor-oss/conductor/blob/1488804170d159021c7e62dce61514b8f31ef9ff/core/src/main/java/com/netflix/conductor/core/execution/AsyncSystemTaskExecutor.java#L164-L175) and [reserve calculation L291–307](https://github.com/conductor-oss/conductor/blob/1488804170d159021c7e62dce61514b8f31ef9ff/core/src/main/java/com/netflix/conductor/core/execution/AsyncSystemTaskExecutor.java#L291-L307) contain the repair. Official release-note page was inaccessible on direct read; earliest containing stable version not established.

At current main [089d1f89](https://github.com/conductor-oss/conductor/commit/089d1f89eafa4fe51e26b05de8a6a71795b718fc), [executor L164–222](https://github.com/conductor-oss/conductor/blob/089d1f89eafa4fe51e26b05de8a6a71795b718fc/core/src/main/java/com/netflix/conductor/core/execution/AsyncSystemTaskExecutor.java#L164-L222) still calls reserve before start; [L292–309](https://github.com/conductor-oss/conductor/blob/089d1f89eafa4fe51e26b05de8a6a71795b718fc/core/src/main/java/com/netflix/conductor/core/execution/AsyncSystemTaskExecutor.java#L292-L309) returns true after setUnackTimeout without reading its boolean return, although [QueueDAO contract](https://github.com/conductor-oss/conductor/blob/089d1f89eafa4fe51e26b05de8a6a71795b718fc/core/src/main/java/com/netflix/conductor/dao/QueueDAO.java) distinguishes false from successful extension. Thus a backend returning false without throwing is not distinguished by this helper; actual incidence and backend concurrency conditions unknown. [L265–282](https://github.com/conductor-oss/conductor/blob/089d1f89eafa4fe51e26b05de8a6a71795b718fc/core/src/main/java/com/netflix/conductor/core/execution/AsyncSystemTaskExecutor.java#L265-L282) has a later nonterminal-save guard, which is useful counterevidence against claiming every late write overwrites a terminal record. [SubWorkflow L178–233](https://github.com/conductor-oss/conductor/blob/089d1f89eafa4fe51e26b05de8a6a71795b718fc/core/src/main/java/com/netflix/conductor/core/execution/tasks/SubWorkflow.java#L178-L233) uses deterministic parent/task/retry identity and idempotent start, but deliberately generates a fresh random ID on certain terminal or previous-schedule collisions. Do not infer a duplicate from that explicit rerun policy; its overlap/recovery semantics require a separate witness.

Closed unmerged alternative [#1383](https://github.com/conductor-oss/conductor/pull/1383/files), exact [059932f7](https://github.com/conductor-oss/conductor/commit/059932f7d7f41e4254a697f50874fc35c5bf36fd): inspected executor and TaskModel patches plus selected integration-test cases. It returns the queue boolean, persists a claim token/deadline, rejects active-claim redelivery and checks token before saving; its visible claim publication and final check/write use separate DAO calls (no atomic token CAS established by this patch). The controllable-worker test covers blocked execution, sweep, forced early delivery and late completion; it is not a live paid-provider or cross-host transactional proof. No independent upstream execution; no claim that the historical incident persists or that #1383 was adopted.

**Necessity critique.** Current Runtime main [d885694b](https://github.com/agent-teams-ai/agent-runtime/commit/d885694b5cabe1f09b3df9f137b36cedd23ff8a4), [S2 L247–290](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L247-L290): command uniqueness/fingerprint, revision CAS, attempt binding and readback without dispatch authority. Current Orchestrator [OD-033 L248–255](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/fb7c4bc5df14815d130de2161a33317e762b0d66/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L248-L255) is open candidate text for original causal budget and single authority partition, not qualification. Actual paused Runtime [#273](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) head [b0f235b2](https://github.com/agent-teams-ai/agent-runtime/commit/b0f235b20de215a236a09c5fad1c156c5be9314d), all four patches inspected: test-only second Host boot same/changed attempt asks real PostgreSQL store, asserts no new committed proof, no local-cut binding and unchanged claim. It explicitly does not open egress or satisfy M08; no new TEST execution authorized while paused.

A — retain the existing durable authority and effect-specific reconciliation, queue only delivers (U9/N8/C2: high contract fit, adapter proof missing, no extra owner). B — rely only on queue visibility/timeout (U4/N4/C2: simple but cannot distinguish slow, dead, or already executed; reject as sole authority). Simplest restricted profile refuses automatic replay after uncertain external invocation until reconciled (U8/N8/C1, availability tradeoff; no new mechanism beyond existing unknown outcome). **Falsifier:** in disposable selected profile, reserve fails with explicit false (separate from throw), crash before send, crash after effect but before result, delay original worker beyond visibility, then replay same command and send late original completion. Assert no dispatch from a failed claim, safe progress for provably unsent work, at most one external effect where idempotency is supported or explicit UNKNOWN without blind replay, no stale publication or extra causal debit; unrelated healthy command progresses. Prerequisites: exact adapter and receipt horizon, synthetic idempotent effect sink, owner policy, independent test authorization. No second queue/lock/claim registry or implementation request.

### Catalog 24 comparator, C2/C3/C4/M5 — worker-advertised capacity is not necessarily a negotiated hard allowance

**Status: open question needing targeted research; refinement of the existing Dapr #11310 lead, not a confirmed defect or additional incident. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 if a public worker capacity contract is frozen; late change affects versioned capabilities and slot accounting under mixed versions, not a need to add a field today.

**Evidence and diagnosis critique.** [Dapr #11310](https://github.com/dapr/dapr/issues/11310) remains an open proposal with no comments or linked implementation located in this bounded search. It reports unequal buffering/dispatch and proposes reintroducing field 2 for per-stream activity allowance, falling back to configured replica cap for undeclared streams and capping aggregate legacy defaults. Old Python 1.17's always-sent default of 100 times CPU count is a proposal-author claim, not independently verified SDK source; no measured skew or compatibility result established. Historical [protobuf removal e562b416](https://github.com/dapr/durabletask-protobuf/commit/e562b416c6286c41159efe833f8a27c85851538a), relevant orchestrator_service.proto patch inspected: removes int32 maxConcurrentActivityWorkItems=2 alongside other limits and reserves 1,2,3,10 in [L491–493](https://github.com/dapr/durabletask-protobuf/blob/e562b416c6286c41159efe833f8a27c85851538a/protos/orchestrator_service.proto#L491-L493). This proves historical wire identity, not that any particular old client sent it or that the server enforced it. Exact current Dapr [5d28ef82 go.mod](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/go.mod) pins durabletask-go 3d8748f979ac; [executor L491–675](https://github.com/dapr/durabletask-go/blob/3d8748f979ac4168f5e2e6b7350065174bb14e73/backend/executor.go#L491-L675) registers stream state, uses one writer and bounded outbox, favors one affinity item, then reads common queue including activities; activity dispatch stamps ownership but does not test a stream-declared uncompleted activity count in that path. [State L80–110](https://github.com/dapr/durabletask-go/blob/3d8748f979ac4168f5e2e6b7350065174bb14e73/backend/executor_stateful.go#L80-L110) interprets capability enum values. Counterevidence: bounded outbox and existing global limits can protect a narrower deployment, and a fast wire consumer can still have a slow executor; neither establishes per-stream physical capacity. No candidate patch/tests/release to inspect; old SDK serialization, pull scheduler aggregation and mixed-version behavior still need verification. Avoid asserting the new proposal fixes fairness.

**Necessity critique.** Existing Runtime [capacity delivery plan L29–40, L122–159](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/capacity-admission-delivery-plan.md#L29-L40) assigns admission and resource-pool truth to distinct existing owners; [atomic admission and receipts](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/capacity-admission-delivery-plan.md#L122-L159), [reclaim](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/capacity-admission-delivery-plan.md#L189-L208), and [readiness table](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/capacity-admission-delivery-plan.md#L339-L348) distinguish transport and active resource truth, no materialized production allocator asserted. A — keep existing configured bounded initial pool with explicit version eligibility and owner-issued reservations; advertised values are observations until admitted (U9/N8/C2: matches current boundaries, proof pending, simpler than new negotiation). B — negotiate per-worker dynamic capacity and reconcile aggregate against configured owner cap (U7/N7/C5: useful for heterogeneous dynamic fleet, needs compatibility and churn tests; defer until profile requires). C — infer capacity directly from old/default-valued field or fast reads (U3/N4/C2: low fit, weak safety, simple implementation; reject as sole authority). **Smallest falsifier:** old sender with present default vs new sender with omitted limit vs explicitly configured sender, one slow worker that reads rapidly and one idle worker; disconnect while work is outstanding. Assert aggregate admitted resource ceiling, independent progress/control, no released slot until exact settlement/fence, no semantic upgrade of historical values without explicit supported compatibility. Prerequisites: verify actual legacy wire bytes and selected versions, named capacity vector/owner and declared compatible profile; no test authorization for paused Runtime, no new field/allocator/decision. Future LOC/effort unknown until profile/SDK evidence; this research changes zero product LOC.

**Batch review:** 18 returned issue rows screened across Conductor OSS (8), Dapr (4), Multica (6), plus targeted historical reports and OpenClaw #222681. Conductor #2021/#2009 and Dapr #11314 already covered; OpenClaw Git replay #222681 deferred because direct product applicability not established. Dapr [#11320](https://github.com/dapr/dapr/issues/11320): inspected [input callback](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/pkg/runtime/processor/binding/send.go#L267-L310) and [output HTTP binding](https://github.com/dapr/dapr/blob/5d28ef822fca8c2d104d0ee33d8b64c0c4c47bb4/pkg/api/http/http.go#L452-L462); [W3C Trace Context §3.4](https://www.w3.org/TR/trace-context/#mutating-the-traceparent-field) explicitly permits new parent span IDs, so reject classifying inbound mutation alone as a defect. Outbound metadata precedence remains open, not a new owner proposal. Both author critique passes recorded above; independent review and execution pending. Current research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/tree/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7), registered study blob same as #76 base [8b686ebb](https://github.com/agent-teams-ai/engineering-research/tree/8b686ebb831c659d1d4cbbe20697495cafd0e476); previous thematic draft head [e1e3e88f](https://github.com/agent-teams-ai/engineering-research/tree/e1e3e88fd32ef0559f0031656dad125ce99dfaa1). #45 not changed. No product, accepted-decision, qualification or board-score change; old Desktop and migration PRs excluded.
