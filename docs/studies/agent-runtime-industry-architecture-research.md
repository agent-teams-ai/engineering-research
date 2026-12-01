---
id: research.studies.runtime-industry
type: study
status: active
owner: research/maintainers
summary: Dated industry evidence migrated from Runtime with original source identities and limits.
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


### Second architecture review: identity, ownership and maintainability — 2026-12-01

This follow-through refines the preceding cross-harness study after the owner's
request to examine long-term maintainability, precise session identities,
layering, modularity and failure risks. It remains research/proposal, not an
adopted design or new scope. Existing sources O1–O5 are still the inspected
owner baselines (readback of the repository heads on 2026-12-01 matched them
for Runtime and Orchestrator). The Runtime foundation and Orchestrator runtime
boundary cited below were also read at those exact revisions. No production
code, product ADR, external provider or deployment was changed or qualified.

#### R1. Identity catalog: every identity answers exactly one question

Do not introduce a universal AgentSession that owns conversation, Work, Run,
configuration, physical process, provider history, credentials and permissions.
Do not use provider/model names, paths, most-recent timestamps, conversation
titles or unqualified vendor-native IDs as primary keys.

| Identity / existing or candidate language | Question answered | Owner | Stability and important cardinality |
| --- | --- | --- | --- |
| Agent identity + Agent Definition version | Who is the logical actor; what behavior was selected? | Existing Agent/Team product authorities | Identity stable; definition revisions immutable. Same name is not same actor; same model is not same role. |
| Conversation identity + branch/source basis (candidate) | Which user-visible interaction and history lineage? | Existing product domain discovery, not Runtime | Can outlive individual Runs. Branching/clear establishes an explicit new history basis. Not a session ID and not execution permission. |
| Work/WorkExecution | Which task and execution/result obligations? | Work Coordination | Actual completion and requirements remain authoritative here, not in transcript. No copying aggregates into context. |
| Run + RunParticipant | Which business execution and participant? | Run Orchestration | Stable product participant in this Run, distinct from definition and runtime activation. Existing Agent occupancy invariant remains. |
| RunPlanVersion + ParticipantActivation | Which admitted plan and activation lifecycle? | Run Orchestration | Immutable plan, separately changing activation. A desired config is not an observed applied config. |
| ManagedRuntimeBinding / RunRuntimeTarget | Which authorized product association and concrete target? | Run Orchestration | Opaque AR references, target-specific admission and cutoff evidence. Existing authority gate controls promotion; no provider DTOs. |
| RuntimeSessionId | Which logical technical session? | AR Agent Execution | Durable identity; at most one independent Run for lifetime in existing integration v1. Multiple sessions may be retained within a Run when owner contract permits. Not the Agent or Conversation ID. |
| ProviderSessionBinding + revision/incarnation | Which exact native conversation is bound, under which compatibility/authority revision? | AR Agent Execution, adapter translates | Native ID scoped to provider instance, account/credential scope, location/storage namespace and relevant profile. Vendor may recycle IDs; never infer identity from string. Mutable compatibility facts are checked, not baked into a global primary key. |
| ExecutionGeneration / public executionEpoch | Which period of technical execution authority? | AR SessionExecutionAuthority | Generation history immutable, fence private; public epoch is observable and scoped to that session, never authority. Different sessions' epochs are not comparable. |
| ProviderHostInstance + boot identity | Which physical process/daemon/remote host incarnation? | AR host custody | Independent lifecycle; PID only diagnostic. V1 does not reuse a provider host instance across sessions or credential generations. |
| RuntimeOperationId / invocation / dispatch attempt | Which accepted unit of work, provider invocation and technical dispatch? | AR Agent Execution | Keep accepted operation identity across supported reattach; attempt/retry is not same as new user intent. Product Operation is a different type. |
| ContextLineage, Manifest, application receipt | Which semantic source basis and exactly what material was applied? | Agent Context (manifest); AR (technical application evidence) | Immutable manifest version and provenance; evidence binding-specific; only owner interprets readiness. |
| CommandId / correlation / causation | Which requested mutation, and how do we trace it? | Receiving command owner; correlation is diagnostic | Stable idempotency key per trusted caller/scope and request digest; correlation is not identity, authorization, or an execution fence. |

Use typed/nominal IDs within owner domain, with validation at published
boundaries. These can be ordinary opaque values, not a new cross-repository
identity framework. Avoid a common "SessionId" exported to all contexts,
a public composite object containing private fences, or a global foreign-key
graph across independently deployable products. Cross-context references are
opaque published identities and are revalidated with trusted scope. Names are
presentation labels. A tenant/account/model selector is not an authorization
proof. Store immutable history separately from small authority aggregates.

Industry analogies are deliberately narrow: Kubernetes separates reusable
names from unique object UIDs and rejects stale resourceVersion updates;
Temporal distinguishes stable Workflow ID and a Run ID for each execution
in a chain. Neither implies that our provider session is a Kubernetes object
or a Temporal workflow, nor that an execution ID authorizes another runtime.
See A1–A3. This reinforces existing Runtime generation separation rather than
creating a new hierarchy.

#### R2. Session affinity is a lookup rule, not another owner

Keep logical continuity and candidate lookup separate. First qualify one
linear Run participant and workspace. Product retains an explicit preferred
opaque technical target per supported selection, if necessary through its
existing bounded association/target inventory. If a selected harness has no
safe compatible target, create one using a stable command identity. Do not
automatically choose newest provider session by date, scan a directory, or
search all agents' histories. If there are multiple candidates, choose the
explicit previously selected target or require a deliberate branch/resume
choice; otherwise fresh portable session is the safe default. No cross-Run
native affinity in the first profile: portable product context may cross
authorized Runs, but the allocated technical RuntimeSession cannot be
reassigned. Native import across independent Runs would require a separate
accepted ownership and disclosure contract.

Candidate eligibility checks trusted tenant/owner, Run/participant association,
history branch and workspace identity, requested harness/config semantics,
exact native storage/remote instance and account scope, actual compatibility
with adapter/protocol/model/tool revisions, retention, current grants and
absence of unresolved custody. These are verification facts, not one giant
immutable hash used as the ID. Model, toolset, provider software version and
other compatibility revisions can change without necessarily changing
identity; evaluate per qualified adapter. Never silently reuse a native
session merely because it matches the provider name or model label.

Technical native reference and private lookup remain AR-owned. If a native
namespace requires uniqueness, enforce the applicable typed identity and
incarnation under that namespace's ownership (not assumed global vendor
uniqueness); refuse ambiguous matches. No second canonical native-session
registry in Orchestrator or the ACL. Do not cache old owner/account lookups as
proof of current authority. Native storage locations, files, secret material
and raw vendor identifiers stay behind trusted AR adapters.

Keep separate lifecycle facts: desired config; effective selection; retained
native state (available/expired/unknown); process custody (attached,
released/cleanup debt/unknown); current authority; operation status; context
readiness. Avoid a combinatorial single enum like active-paused-resumed-closed.
An inactive affinity might have retained native state and no local process;
a remote native process may still be executing. A released local handle or
lost connection does not prove remote stop. Retire binding and native data
using owner-specific retention/revocation, not UI deletion of a conversation
or clearing one cache.

Candidate patterns for the actual ownership decision:

| Alternative | Usefulness / reliability / complexity (ordinal, 10 high) | Decision |
| --- | --- | --- |
| Fresh RuntimeSession for each portable switch, no affinity yet | 8/8/3 | Initial slice if it satisfies same-chat UX; retains immutable history references and current business gate. No fake native resume. |
| Multiple retained RuntimeSessions under existing Run participant, with explicit single active action-capable target | 10/9/6 | Preferred for A→B→A native reuse if same-session suspension/reactivation and cross-target cutoff are qualified. Each RuntimeSession keeps own binding and technical generation. |
| One RuntimeSession holds multiple historical native bindings and switches binding revisions | 8/7/8 | Possible but requires reviewing current session/binding authority, recovery, feeds and compatibility; native source of truth risks mixing identities. Reconsider only if concrete counterexample to separate sessions or independent AR consumer requirement. |
| One shared service/global session graph, including provider-native and business data | 5/4/9 | Reject: second owner, cross-product coupling, noisy failure domain. |
| Direct UI-owned binding map by provider name | 4/3/3 | Reject: racing clients, implicit rebind, wrong identity, no restart reconciliation. |

Scores are design estimates, not benchmarks or proof. The preferred multiple
session path is conditional on the existing cutoff semantics: do not reopen
a terminal session or a cut operation. A new eligible activation/operation
must obtain fresh authority; if safe reuse of the retained technical
RuntimeSession is unsupported, use authorized portable fresh session instead.
If the product is truly independent of Orchestrator, its consumer owns its
own logical target policy. AR still enforces all of its technical and
scope/custody invariants; it must not depend on our Run model.

#### R3. Two existing authority boundaries, no third controller

Important refinement: the accepted AR ExecutionGeneration model enforces
one current non-terminal generation **per RuntimeSession**. This alone
does not ensure that two different RuntimeSessions belonging to one product
participant cannot act at once. Likewise, the existing Run occupancy rule
(one unreleased active occupancy per Agent) alone does not prove two
targets in that same occupancy have mutually exclusive mutation authority.
This is a concrete specification/qualification gap for the proposed switch
feature, not evidence of a present product defect.

Use existing Run-owned authority admission, target registration and cutoff
obligations (ADR-0079/0101 context); make the affected participant's sequential
action-capable target selection explicit within those consistency boundaries.
Do not introduce a second cross-context lock/authority aggregate merely named
SwitchCoordinator. A small owner-local durable transition record (or existing
Operation/process state with the additional needed references) is enough.
Prove the exact exclusion key: tenant/Run/participant and admitted sequential
work/resource scope, not a global Agent/tenant/workspace mutex that blocks
unrelated team members. Workspace write exclusivity across different
participants is a separate owner policy; parallel collaboration requires
its own scoped permissions/placement.

AR's per-session execution authority, effect cutoff and custody are not
substitutable by the product's desired pointer or a database unique constraint.
A product gate decides who may be admitted; AR's receiver-side durable
negative operation-intent guard, scope checks and physical custody determine
whether a delayed accepted command can still execute. If a provider cannot
supply a truthful cutoff/containment guarantee for the conflicting scope,
return typed pending/reconciliation/unsupported, not a premature success.
Do not design globally distributed transactions or hold an SQL lock while
waiting for an external model/process.

Conceptual transition (not wire/API schema):
1. Accept Switch intent under existing Run authority, scoped stable command
   ID plus expected revision and canonical intent digest; persist child IDs
   and owner-local outbox before dispatch. Reject changed parameters under
   same command ID. Current pointer remains old; display requested target
   separately.
2. Preflight capabilities and policy; block further new conflicting old
   dispatch admissions. Record actual target and expected source revision.
   Distinguish previously accepted queued commands from not accepted user
   drafts. No unapproved retarget of accepted input.
3. Reconcile already accepted work; obtain exact cutoff for old conflicting
   admissions and proof that relevant effects/process/children cannot act.
   Include durable prevention of delayed commands not yet materialized by AR.
   One stale idle snapshot, output epoch or expired lease cannot prove this.
4. Commit product target promotion via existing Run authority CAS, linked
   to actual cutoff receipt, and revalidate cancel/revocation/revisions.
   Candidate preflight or read-only preparation must not authorize workload
   effects. Issue successor AR activation/context application through
   consumer-owned ports. Readiness requires evidence for actual target/
   binding and current promoted manifest. No provider work before these
   predicates; distinguish no-turn context application from initial prompt.
5. Advance actual effective state only from matched evidence; update
   projection and return original command receipt on retry. Reject late
   observations as authority transitions while retaining legitimate historical
   output under its own policy. Cancellation remains sticky. If old cutoff
   succeeded but target preparation fails, remain paused/recovery-required;
   returning to A is a new transition and fresh admission, not resurrection.

No global event-order assumption across feeds. A public epoch is only local
to its RuntimeSession. The user-facing timeline may have deterministic
presentation order, but the product authority derives from matched command,
target, source cursor/revision and typed receipt, not latest message, event
timestamp or max epoch. Preserve legitimate late predecessor evidence
without admitting it as successor progress. No separate event store.

Small synthetic interleaving check executed in this research session (not
product tests): explore reachable finite states via breadth-first search,
deduplicated by all Boolean flags and phase. State starts at A with no
request, delivery, cut, proof, cancellation or B active. Actions:
requestSwitch (A→switching), cancel (sticky), deliverOld (one delayed
dispatch if not cut/cancelled), cutoff (sets old inactive and durable cut),
proveCut (only after cut), promoteB (switching→B), deliverB (only after B
promotion and not cancelled), lateOldObservation (after old delivered and
proof), retrySwitch (same request; no new effect).
Naive policy permits promoteB without proof and lets a late observation
reopen A. Guarded policy requires proof before promotion and late
observations cannot reopen A. Both assume atomic abstract cutoff blocks
all delayed old dispatch, and cancellation denies later deliveries.

| Policy | Reachable distinct states | Old and B simultaneously active | Late observation reopens A |
| --- | ---: | --- | --- |
| Naive | 84 | Counterexample: requestSwitch, deliverOld, promoteB, deliverB | Counterexample: requestSwitch, deliverOld, cutoff, proveCut, lateOldObservation |
| Guarded | 50 | None in this model | None in this model |

This proves only properties of that deliberately small abstraction; the
guarded model assumes rather than implements receiver cutoff, omits real
transactions, retries/ACK loss, leases, child effects, provider state,
multi-participant policy, context fit, persistent restart and actual cancel
of already active work. It is a useful counterexample, not a concurrency
qualification or exhaustive product model. Follow with deterministic state
transition fixtures and actual two-worker PostgreSQL plus native adapter
E2E only in the admitted owner feature. No new model checker dependency
needed for this small test.

#### R4. Feature structure and dependency direction

Follow the existing Runtime [feature structure and dependency rules][A-runtime]
rather than inventing a new layer standard. Keep vertical features within
existing bounded contexts, each with the minimum necessary layers. A
provider is an adapter/profile, not a separate business bounded context;
a session history is not a separate microservice merely because it can grow.

Illustrative responsibilities, not new directory/package names:
- Run Orchestration application: change execution target use case, current
  selection/transition policy in domain, ports to inspect capability,
  request cutoff, request session/context application and observe outcomes.
  Existing local repository/UoW, receipt/outbox; no direct AR table access.
- Agent Context application: create an authorized successor manifest,
  validate required content/coverage; references from Conversation/Work/
  policy owners through existing seams; no direct provider history parser.
- AR Agent Execution feature(s): session lifecycle and authority invariants;
  application coordinates inspect/prepare/continue/apply/cutoff with narrow
  provider capability interfaces, storage and custody ports. Adapter
  resolves native reference, calls vendor, translates observations/errors.
  Existing profile/Provider Access/Runtime Security retain their owners.
- Provider-specific adapters: supported configuration/resume/initial input,
  native history decoding, wire transport and version-dependent behavior;
  no product policy, routing, permission elevation, or direct writes to
  canonical aggregates. Do not implement identical fake no-op methods for
  unsupported capabilities; represent typed unavailable/unknown explicitly.
- Composition only resolves actual implementations and qualified profiles,
  including Get Modular wiring where already admitted; no service locator
  or module-level mutable active session. Headless clients see published
  commands and read projections; shared UI behavior can be independently
  composed, never authoritative.

Domain only same-context domain imports. Application owns ports; adapters
depend inward, composition wires concrete implementations. Published
Language and consumer ACL translate meaning; transport/SDK DTOs, DB models
and domain types remain distinct where semantic differences require it.
Do not introduce duplicate pass-through wrappers merely for layering.
Pure capability evidence/value types can be shared within their owner;
extract generic libraries only after a second concrete consumer and real
duplicate invariant, not a global common/types package. No circular imports
between business contexts; no UI/Node/CLI/provider SDK imported by domain.
Use existing architecture tooling and negative import fixtures; do not
add a new architecture enforcement framework.

Minimal interface segregation: consumers obtain capability facts, perform
technical session continuation, apply context and control operations
through existing narrow ports extended only if demonstrated necessary.
Prefer explicit typed strategy choice (native compatible, portable,
unsupported/unknown) over a provider-name switch in core or a mega interface.
The application selects strategy before dispatch; adapters may select a
documented native mechanism but cannot silently switch product identity,
policy, account, workspace or provider. Stable typed error categories
(unsupported, incompatible, stale, denied, unavailable, reconcile-required,
context-too-large) map to clear UX; retain provider-specific diagnostic
detail behind protected adapter boundary. Do not flatten an uncertain effect
into generic retryable error. API command receipt is not operation completion.

DDD: distinguish aggregate/transaction boundaries from module boundaries
and deployments. Small Run authority and AR SessionExecutionAuthority are
different owner-local roots; context manifest and history are immutable
artifacts with bounded reference indexes. There is no reason to add
Conversation as a new bounded context solely for switching: settle actual
semantic ownership and existing Agent Communication/Execution Observation
relationship in domain discovery. Product history view can contain projections
of canonical source occurrences without claiming a global authoritative event
log. A no-turn technical context application is not a WorkExecution. Clean
architecture is semantic isolation, not duplicating a DTO in six layers.
Microsoft DDD/ACL references A4–A5 support these distinctions.

#### R5. Persistence, query and operations without session confusion

Prefer normalized owner-local records: small current authority/binding
pointers, immutable target/activation and operation references, bounded
native affinity index, immutable manifest/coverage reference, separate
append-only evidence and read projection. Reuse existing store/receipt/
outbox/inbox, retention and tombstone contracts; these are proposed storage
responsibilities, not mandated SQL table names. One authoritative pointer
or owner-local unique/CAS constraint can enforce no duplicate live target
in the qualified scope; a PostgreSQL partial unique index is an option
when normalized live rows actually need one (A6). It cannot enforce external
provider effects or cross-store custody. Prefer simple primary/unique keys
and indexes for actual lookups, not table-per-provider, JSON dump of all
sessions, directory scans or global session catalog. Keep inactive native
references cheap; lazy load details and paginated history only when needed.

Observe the whole lifecycle without exposing private IDs to users. A read
projection should answer "what did the user select, what actually executed,
which exact continuation grade, what was applied, what is pending and why?"
Use stable opaque product IDs and published runtime refs, binding/activation
revision where public, operation refs, command/correlation/causation ID and
source feed coordinates. Do not put raw native IDs, prompt/tool content,
credentials, private fence or tenant-sensitive fields in general logs or
trace baggage; protect diagnostics with existing owner authorization.
Use bounded low-cardinality metrics (provider kind, continuation grade,
outcome/reason) and controlled high-cardinality diagnostic traces. No new
telemetry stack proposed. OpenTelemetry A7 is a reference for correlation,
not authorization. Distinguish actual usage/model from selected config.
Do not compute current session state by replaying every chat message.

API/UX: same logical thread and Work; selection indicates next target,
active badge indicates actual executor, transition chip shows pending
cutoff/prepare/context/recovery. Optional details show switch timeline,
native resume versus portable fresh, context gaps and explicit fork. A user
can return to last compatible harness without knowing native IDs; if prior
session expired, explain fresh continuation and preserve history. If multiple
forks exist, explicit branch selection rather than guessing latest. No
surprise cross-account/local-to-cloud transfer. Preserve queued drafts and
explain accepted command disposition; one command outcome across retries.
Admin/diagnostic tooling should query one product interaction's linked
target lineage, not list raw vendor sessions by filename. Deleting product
history and provider state are separate owner-specific requests; report
retention/erasure limits and retain minimal authorized tombstones or
unresolved cleanup debt. Backup/restore must not restore old authority
from a retained session record.

#### R6. Risk register and discriminating acceptance

Impact (I) and mitigation are engineering judgments. These are failure
possibilities to qualify, not current confirmed production defects.

| Risk | I/10 | Smallest rejecting evidence and owner |
| --- | ---: | --- |
| Wrong native session reused (same display name/native string; different owner, account, branch or host) | 10 | Negative lookup/read/control across exact scopes; ambiguous native match refuses; AR/Run owners |
| Two runtime sessions simultaneously action-capable for one sequential participant | 10 | Concurrent switch/old delayed command, actual receiver cutoff and physical effect checks; Run gate + AR |
| Retired authority or cut operation resurrected on retry/replay | 10 | Cancel/switch/reconnect/lost ACK, old revision rejects; preserve original receipt and negative intent; Run/AR |
| Same-session resume treated as cross-harness migration | 9 | Capability absent/incompatible/expired returns truthful portable or unsupported, no pretend resume; AR |
| Conversation branch or new Run aliases old technical authority | 9 | Fork/reset/new Run, unchanged title/model/native ID; lifetime allocation holds; Run/Context/AR |
| Context "cursor advanced" but mandatory material not applied | 9 | Noncontiguous omission and changed manifest at unchanged ordinal; exact bound evidence; Context/AR |
| Cross-boundary disclosure and stale approvals after tool/policy change | 10 | Revocation, new account or local→remote; current grants, no prior callback reuse; authority owners |
| Generic SessionManager grows into cross-domain god module | 8 | Dependency/import and ownership review; no business policy in adapter/ACL/composition, no direct store joins; owner teams |
| Crash between owner-local commit and external dispatch/ACK | 10 | Replay same command with digest, duplicate/conflicting keys, reconciliation under exact cutoff; Run/AR |
| Idle-process or session reference accumulation; giant aggregate/history scan | 8 | Retained count/byte/age bounds and realistic switch burst; measure independently of idle identities; AR/Context/C0–C3 |
| Wrong actual model/selection and misleading ready indicator | 8 | Rejected config, provider downgrade, late output; observed-versus-applied readback with typed grade; projection owners |
| Mixed adapter versions, deleted session, restore of old snapshot | 9 | Version pin/capability compatibility, deletion tombstone and recovery horizon, never stale authority resurrection; storage/release owners |

AWS A8–A9 provide useful idempotent command and outbox design precedent:
same caller key with different intent conflicts; atomically store local
receipt/intent, consume duplicate events safely. They do not prove
exactly-once provider side effects. Use existing idempotency/negative
operation intent and reconciliation, not extra broker or global locking.

Review passes performed by author, not independent reviewers: (1) identity
and lifecycle collision; (2) DDD ownership and dependency direction; (3)
concurrency with delayed command and stale observation counterexamples;
(4) compatibility, branch and account scope; (5) storage/retention and
fleet cost; (6) UX, observability and recovery; (7) scope/minimalism. The
strongest alternative remains a fresh portable continuation first. A native
affinity layer is justified only by measured continuation quality/latency/
cost or user need and qualified reuse. No universal state format, extra
microservice or new generic event framework. Native affinity design fit
9/10, potential reliability 9/10, complexity 6–7/10, confidence 8/10
(conditional design judgments). Exact LOC and deadlines not re-estimated:
depends on existing owner capabilities, particularly safe cross-session
cutoff, Conversation ownership and native suspend/reactivate.

Owner decision questions before affected public contracts are frozen:
(a) decide the product sequential execution scope and prove exact cross-target
exclusion including pre-materialization cutoff, not just per-session epochs;
(b) settle one explicit affinity lookup and branch/Run lifetime policy;
(c) settle how technical binding suspension vs terminal close is represented
in the actual qualified adapter profile; (d) decide required context and
receipt strength, including providers supporting only inline context;
(e) agree shared headless projection vocabulary and bounded error/recovery UX.
Then run fresh portable first, native A→B→A second, active switch and fallback
only after cutoff/effect evidence. Link through current owner ADR/open
decisions; research publication does not resolve them or expand unrelated
V1, S1–S5 or C0–C3 delivery. No implementation without owner-local admission.

#### Additional sources for second review

All external web references below are observed on 2026-12-01 (rolling
documentation; conceptual analogies, not measured qualifications).
- A1: Kubernetes [Object names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/).
- A2: Kubernetes [API concepts: updates and resourceVersion](https://kubernetes.io/docs/reference/using-api/api-concepts/).
- A3: Temporal [Workflow execution chains](https://docs.temporal.io/workflow-execution) and [Continue-As-New](https://docs.temporal.io/develop/go/workflows/continue-as-new).
- A4: Microsoft [Domain analysis](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis) and [Tactical DDD](https://learn.microsoft.com/en-us/azure/architecture/microservices/model/tactical-ddd).
- A5: Microsoft [Anti-corruption layer](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer).
- A6: PostgreSQL [Partial unique index example 11.3](https://www.postgresql.org/docs/16/indexes-partial.html).
- A7: OpenTelemetry [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) and [Baggage API](https://opentelemetry.io/docs/specs/otel/baggage/api/).
- A8: AWS Builders' Library [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).
- A9: AWS [Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).
- Pinned product contract: [Run/Runtime boundary](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/architecture/runtime-boundary.md), particularly interface segregation, readiness, identity/fencing, separate feeds and idempotency. O1–O5 above remain governing source observations.

[A-runtime]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/architecture-foundation.md#feature-structure

Publication: existing indexed study extended append-only. Original study and
prior review preserved. No independent review or local Docs Protocol/CI
success claimed; bounded synthetic transition exploration is the only
executed check beyond source inspection and repository readback.
