---
id: research.studies.runtime-frameworks
type: study
status: active
owner: research/maintainers
summary: Dated agent-framework evidence migrated from Runtime with product applicability distinguished.
---

# Agent Runtime Framework Research

## Import provenance and applicability

Imported into the central draft on 2026-11-04 from [the exact Runtime source](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-framework-research.md). Original stable ID: `evidence.agent-runtime.modular.frameworks`. Original SHA-256: `3e7f7b3d411931c7c8872fdee2eab308268e60f003d5bb1015720f33d8fd0956`. The [unchanged original bytes](../../evidence/imports/agent-runtime/agent-runtime-framework-research.md) and [manifest](../../data/import-provenance.json) retain the former metadata and source identity.

**The original dates, upstream versions, defect status and review limitations below are unchanged. This is not a November upstream re-audit.** Sections referring to Runtime choices, delivery slices, proposed tests or acceptance are historical owner-specific applicability, not central policy. Their current decisions remain in Runtime. The maintained central document has a new catalog ID; K/MR/GP lesson identities and original heading anchors remain intact. Product source bodies are retained for historical continuity; their maintained notices route readers to the central draft. Publication and reciprocal-route evidence are recorded in the [migration ledger](../methodology/research-migration.md).

## Targeted approval-state follow-up — 2026-12-02

The previous Python SDK research pin was [b040da5](https://github.com/openai/openai-agents-python/commit/b040da59037b1a34fee3a0dd4da95a571460eb98) (0.24.0); the TypeScript SDK pin was [be4f1f9](https://github.com/openai/openai-agents-js/commit/be4f1f9aa4ad4f03cc5db5fdd57d0d0136923570) (0.21.0). The December 1 releases include a concrete correction to the handling of approvals and rejections when a tool's default changes:

- Python [v0.26.2](https://github.com/openai/openai-agents-python/commit/24c238d28c9910d78d6166a91ddb3cc3c3b2efd0), [PR 6293](https://github.com/openai/openai-agents-python/pull/6293), merge [f59a089](https://github.com/openai/openai-agents-python/commit/f59a0893ecd23ce31efae9f258510031e7fea94d).
- JavaScript 0.23.1, [PR 2806](https://github.com/openai/openai-agents-js/pull/2806), merge [8720442](https://github.com/openai/openai-agents-js/commit/872044242bc73286f91de6d416407ca8fde9d0ac).

Inspected patches in run context and run state: explicit per-call decisions are now kept separately from tool defaults; a default change must not overwrite an explicit decision. Schema 1.26 carries defaults, including nested state; older readers reject that schema, so reader-first rollout matters. Python ordinary snapshots without the new feature can retain schema 1.22. Upstream regression coverage described/inspected, not independently executed. This is a corrected SDK behavior, not evidence of a persistent defect in the corrected release or a general authorization guarantee.

Applicability: existing OD-032 exact-action/last-mile owner and OD-012 question 10; existing Runtime operation/approval continuation contracts. The example supports preserving explicit decision identity across defaults and serialization; it does not prove receiver-side authorization, revocation, fleet capacity or effects executed exactly once. No new gate or architecture choice.

Separately, Google ADK Python [v2.15.1](https://github.com/google/adk-python/commit/4798b7fe4c2a41134b3d9cea1e3986a7d04211b6) November 25 release notes describe RemoteA2A stream final-chunk behavior; experimental buffered session support is discovery evidence, not proof of durable acceptance. Other frameworks and historical scores are not refreshed by this narrow check.

## Observed target

Primary-source research dated 2026-10-27, baseline `c59fe8364071530d09b48eda47d41620f3f59c25`; exact upstream source identities and limits are recorded below. Related synthesis: [Agent Runtime Modular Research](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-modular-research.md).

## Method

Static source, manifest, official documentation and selected change-history review. Source facts, documented limits, historical fixes and our engineering inferences are distinguished below. Independent critiques and dispositions are retained in the [review record](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-modular-research-review.md).

## Results

Дата проверки: **27 октября 2026**. Автор: независимый исследователь `research_frameworks`.

## 1. Контекст и пределы

Исходный план найден: [greenfield foundation](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-greenfield-foundation-plan.md), [решения и reviews](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-foundation-decisions-and-review.md), [предыдущее отраслевое исследование](agent-runtime-industry-architecture-research.md), snapshot **c59fe8364071530d09b48eda47d41620f3f59c25**, ветка **docs/architecture-program-v3**, PR235.

Это дополнение к существующим 52 reference entries, а не новый список якобы неисследованных конкурентов. Сохраняются четыре accepted contexts AE/PA/RS/RC, Operations как библиотечный механизм AE, первый ordinary S2 PostgreSQL, TypeScript application layer, отдельная native custody lane, ConnectRPC direction, обязательная поддержка public factory ports с первого релиза. Исследование не принимает новый runtime, не заменяет ADR и не доказывает qualification.

Проверены текущие официальные документы, manifests, interfaces и отдельные ADR/implementation files. Живые workloads SDK, API-вызовы моделей, реальные security exploits и benchmark не запускались. Некоторые исходники прочитаны через GitHub connector, поскольку сетевой доступ shell закрыт. Возраст проекта, звёзды и маркетинговые заявления в оценки не входят.

Классификация: **S** — факт проверенного исходника; **D** — документированное поведение; **H** — историческая проблема/миграция; **P** — предложенное upstream решение с неполной проверкой реализации; **I** — наш вывод. Отдельный факт не является доказательством всего проекта.

## 2. Точные snapshots и актуальность

| Проект | Проверенный HEAD | Версия в source manifest | Как использовать в сравнении |
| --- | --- | --- | --- |
| OpenAI Agents SDK Python | [b040da59037b1a34fee3a0dd4da95a571460eb98](https://github.com/openai/openai-agents-python/commit/b040da59037b1a34fee3a0dd4da95a571460eb98), 2026-10-27 | 0.24.0 в pyproject.toml | Актуальный agent/tool-loop SDK; прямой конкурент отдельным capability, не полная замена нашего lifecycle |
| OpenAI Agents SDK TypeScript | [be4f1f9aa4ad4f03cc5db5fdd57d0d0136923570](https://github.com/openai/openai-agents-js/commit/be4f1f9aa4ad4f03cc5db5fdd57d0d0136923570), 2026-10-21 | agents-core 0.21.0 | Особенно полезен для package surface и adapter design |
| Google ADK Python | [c54b253eba3359264a5f86805051aeb6cd93034d](https://github.com/google/adk-python/commit/c54b253eba3359264a5f86805051aeb6cd93034d), 2026-10-27 | 2.13.0 в version.py | Актуальный runtime/workflow/session framework; Python evidence не переносится автоматически на JS/Go/Java |
| Microsoft Agent Framework | [981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86](https://github.com/microsoft/agent-framework/commit/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86), 2026-10-27 | agent-framework-core 1.23.0 | Текущий Microsoft comparator; Python и .NET contracts рассматриваются отдельно |
| Microsoft AutoGen | [004749e6b7102c8fd317b9b1499ce5807223c278](https://github.com/microsoft/autogen/commit/004749e6b7102c8fd317b9b1499ce5807223c278), 2026-10-16 | Релиз не исследован | README сообщает archived и отсутствие fixes/support. Исторический источник, не основной candidate для greenfield adoption |
| Semantic Kernel | [660b1a4674aeaa74305cf06b023ecb1664fd0176](https://github.com/microsoft/semantic-kernel/commit/660b1a4674aeaa74305cf06b023ecb1664fd0176), 2026-10-27 | Версия не исследована | README направляет новых пользователей к MAF; на snapshot коммиты продолжаются. Не объявлять SK архивированным по аналогии с AutoGen |

Source manifest version не означает проверенный опубликованный release, tarball или воспроизведённую установку.

**Свежесть документации имеет значение.** AutoGen README в начале уже сообщает archived, а ниже сохраняет старую фразу maintenance mode. При конфликте использован свежий явный статус и соответствующий commit от 16.10.2026. Microsoft migration guide всё ещё содержит устаревающие строки «Anthropic/Ollama planned», хотя нынешние overview и source package tree содержат реализации. Поэтому эти строки не использованы как текущие конкурентные недостатки.

Источники статуса: [AutoGen README, строки 14–31](https://github.com/microsoft/autogen/blob/004749e6b7102c8fd317b9b1499ce5807223c278/README.md#L14-L31), [SK README](https://github.com/microsoft/semantic-kernel/blob/660b1a4674aeaa74305cf06b023ecb1664fd0176/README.md#L1-L6), [MAF overview](https://learn.microsoft.com/en-us/agent-framework/overview/).

## 3. Доказанные архитектурные находки

### F01. Отдельный package core ещё не означает provider-neutral contract

**S — OpenAI.** Python Model принимает и возвращает Responses-shaped input/events, а input/output aliases в items.py ссылаются на OpenAI SDK. JS опубликован отдельными agents-core, agents-openai, agents-realtime и agents-extensions, но agents-core на проверенном snapshot прямо зависит от openai ^7.2.0. Это осознанная форма SDK, не доказанный функциональный баг и не утверждение отсутствия поддержки других моделей.

**Плюс:** понятная модель вызова, provider adapters, полноценный runner/tool loop, отдельные package entry points. **Цена для нашего scope:** если такой ModelProvider сделать core contract agent-runtime, семантика выбранного API становится частью независимого runtime, а смена модели остаётся внутри прежнего harness.

**I — применение:** сохранить уже принятый whole-harness seam. Adapter может использовать OpenAI SDK внутри. AE/Operations не должны импортировать Responses items, prompt DTO или SDK RunState. Не писать собственный универсальный ModelProvider поверх уже нейтрального operational contract: это лишний слой без отдельного consumer.

Источники: [Python Model, строки 37–148](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/src/agents/models/interface.py#L37-L148), [type aliases](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/src/agents/items.py#L12-L88), [JS core manifest](https://github.com/openai/openai-agents-js/blob/be4f1f9aa4ad4f03cc5db5fdd57d0d0136923570/packages/agents-core/package.json#L130-L141).

### F02. Microsoft документирует цену provider dependencies в core и исправляет её

**H + S.** ADR-0021 прямо описывает прежнее смешение core abstractions с OpenAI/Azure implementations и зависимостями. Решение выделяет agent-framework-openai и оставляет compatibility namespaces ленивыми gateways. В текущем core manifest нет OpenAI/Azure SDK dependencies: реализация соответствует узкой проверенной части решения.

**Плюс:** разделение не заставляет пользователя собирать всё вручную — удобный import/facade сохранён. **Цена:** прежние публичные имена и namespaces потребовали migration/deprecation; modularity не бесплатна после публикации.

**I — применение:** consumer-friendly facade поверх отдельных библиотек допустим. Он не должен быть единственным доступным входом и не должен устанавливать/запускать все интеграции. Каждый runtime library выпускается с явным dependency graph; переносимые contracts выбираются до первых независимых consumers. В MVP не копировать legacy aliases без обязательства compatibility.

Источники: [ADR-0021, accepted, 2026-03-20](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/docs/decisions/0021-provider-leading-clients.md#L11-L40), [core pyproject dependencies](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/python/packages/core/pyproject.toml#L26-L34).

### F03. Google ADK: модули services полезны, но внутренний язык остаётся Gemini-shaped

**S.** В ADK LlmRequest.contents используется google.genai.types.Content, а config — GenerateContentConfig. Event наследует LlmResponse. Базовый install содержит google-genai вместе с FastAPI, uvicorn, aiosqlite и прочими runtime/developer dependencies; многие дополнительные интеграции вынесены в extras. SessionService существует как отдельный интерфейс.

**Плюс:** agent code может работать через session/artifact/memory services, а invocation events имеют явные identity и workflow metadata. **Цена для независимого low-level runtime:** перенос полного ADK Event или LlmRequest в core потянет чужой язык и lifecycle assumptions. Наличие модулей внутри одного distribution не обеспечивает минимальную installation surface для каждого механизма.

**I — применение:** reusable Operations library должна устанавливаться и типизироваться без web server, provider SDK и native platform implementation. ADK остаётся одним адаптируемым harness. Не переносить его Event наследование в нашу domain model только ради «DRY».

Источники: [LlmRequest, строки 21–90](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/models/llm_request.py#L21-L90), [Event](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/events/event.py#L87-L156), [base dependencies/extras](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/pyproject.toml#L33-L62), [SessionService](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/sessions/base_session_service.py#L63-L130).

### F04. Capabilities нужно объявлять, а не угадывать по имени модели

**S — полезное исправление ADK.** BaseLlm.capabilities возвращает validated capability snapshot. Deprecated fallback ещё распознаёт часть возможностей по имени/variant; собственные Gemini/LiteLlm implementations явно объявляют capability. LlmCapabilities запрещает неизвестные поля, immutable, а default output_schema_and_tools — false. Документирован риск model_copy(update=...), который обходит validation.

**I — применение:** выбранный harness/profile явно заявляет поддержанный capability contract; unsupported нельзя превращать в успешный no-op. Name-based auto-detection не даёт права включить resume/fork/approval/kill/drain. Но self-report тоже не равен qualification или RS permission: нужны отдельные compatibility/authorization checks уже принятого F10. Immutable descriptor не должен кешировать динамический credential grant.

**Минимальный negative case:** adapter называется как поддержанный vendor, но не реализует continuation; его запуск с required continuation отвергается до защищённого эффекта. Опечатка capability field должна быть ошибкой construction/validation, а не silent fallback.

Источники: [BaseLlm capability property and fallback](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/models/base_llm.py#L36-L126), [LlmCapabilities](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/models/_capabilities.py#L52-L85).

### F05. Guardrail pipeline не является универсальной authorization boundary

**D — OpenAI.** Parallel input guardrails являются default и могут завершиться после начала модели/выполнения tools. Blocking mode позволяет проверить вход до старта. Tool guardrails применяются к FunctionTool pipeline, в том числе к настроенным local MCP tools; handoff, hosted и ряд built-in execution tools используют другие paths. Это явно описанные границы, а не скрытая vulnerability.

**I — применение:** RS authorization перед фактическим защищённым эффектом не заменяется общей hook/guardrail над user input. «У adapter есть beforeTool hook» недостаточно для обещания контроля любых effects. В capability/profile указываются interceptable effect paths и hosted effects, которые контролируются только provider-side policy либо не поддержаны.

**Минимальная проверка:** разрешение отозвано между approval и dispatch; ordinary function, delegated agent, hosted tool и built-in execution path должны либо проверить актуальный grant у своего enforcement owner, либо быть недоступны в заявленном strict profile. Из этого не следует строить новый universal security middleware: существующие RS/PA/adapters остаются владельцами.

Источник: [guardrails guide](https://openai.github.io/openai-agents-python/guardrails/), [pinned guide, execution modes and tool scope](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/docs/guardrails.md#L10-L80).

### F06. Conversation history должна иметь одного владельца подачи в модель

**D + P.** OpenAI Session нельзя комбинировать в одном run с conversation_id/previous_response_id/auto_previous_response_id. Это полезный явный запрет двойной истории. Microsoft ADR о Foundry history-source описывает duplicate prior turns, когда host replay transcript соединяется с restored downstream service_session_id. ADR имеет status proposed; весь fix/PR/released deployment здесь не проверен. Нельзя выдавать его за текущий подтверждённый MAF defect или уже исправленный во всех версиях.

**I — применение:** AE owns execution/session binding; harness owns own history semantics; runtime output projection не должна автоматически становиться повторным model input. В adapter нужно явно выбрать history authority для данного continuation path. Нельзя одновременно передавать полный transcript и opaque downstream continuation, если API не документирует такую комбинацию.

**Минимальный тест:** первый turn, сохранение provider locator, host restart, повторный turn; spy/model transport получает прошлую реплику ровно в разрешённой форме, не двумя каналами. Отдельно switch model/harness: supported new binding не выдаётся за lossless migration существующей conversation.

Источники: [OpenAI sessions overview](https://openai.github.io/openai-agents-python/sessions/), [MAF proposed ADR-0039 history source](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/docs/decisions/0039-python-foundry-hosting-history-source.md#L1-L27).

### F07. Protocol compatibility не гарантирует concurrent reuse

**S — MAF.** SupportsChatGetResponse прямо предупреждает: structural protocol conformance сам по себе не гарантирует reuse instance across concurrent calls. У ADK BaseLlm, наоборот, есть конкретный contract о concurrent calls через shared model instance внутри event loop. Подпись похожего метода не делает эти lifetime/concurrency contracts одинаковыми.

**I — применение:** public implementer surface должен фиксировать acquired/borrowed ownership, sharing scope, concurrency и closing semantics. Conformance kit проверяет не только DTO и happy path. Нет оснований требовать per-operation instance от всех adapters или singleton от всех libraries: ограничения конкретного consumer и implementation должны совпадать.

**Минимальные cases:** два независимых scopes одновременно; cancellation одного не закрывает borrowed shared client второго; owning Host закрывает ресурс один раз после settled borrowers; adapter, допускающий только serial use, получает подходящий local bound и не скрывает это.

Источники: [MAF SupportsChatGetResponse, строки 85–101](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/python/packages/core/agent_framework/_clients.py#L85-L101), [ADK BaseLlm concurrency note](https://github.com/google/adk-python/blob/c54b253eba3359264a5f86805051aeb6cd93034d/src/google/adk/models/base_llm.py#L36-L42).

### F08. Semantic storage contract важнее одинаковых CRUD имён

**H + S — MAF .NET.** Upstream ADR объясняет проблему двух AgentSessionStore с разными Get semantics: один creates missing session, другой returns null. Текущий Abstractions AgentSessionStore содержит отдельные GetSessionAsync и GetOrCreateSessionAsync, а AgentSessionStoreKey включает все named partitions. ADR metadata ещё proposed, поэтому реализация проверена отдельно. Ключ и contract имеются в source, release qualification не утверждается.

**I — применение:** одинаковые названия repositories не создают Liskov substitutability. Для нашего semantic store фиксируются preconditions, atomicity, absent/conflict/unknown outcomes и scope. Tenant/key normalization не должен происходить по-разному в load/save/delete/observe. Но нам не нужен новый generic SessionStore сейчас: ordinary S2 уже имеет собственный consumer-owned semantic contract.

**Минимальные cases:** missing read не создаёт state; одинаковый logical ID при разных trusted scopes адресует разные записи; неизвестный partition не отбрасывается; перестановка equivalent key fields не создаёт другую identity. Это подтверждает существующие F16 и S2 owner stores, не расширяет scope на universal history DB.

Источники: [ADR-0039 store rationale](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/docs/decisions/0039-shared-agent-session-store.md#L10-L55), [actual store methods](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/dotnet/src/Microsoft.Agents.AI.Abstractions/AgentSessionStore.cs#L20-L95), [actual immutable key](https://github.com/microsoft/agent-framework/blob/981f70e3c7bb9d8062dd5e7eafbca1684c6a9a86/dotnet/src/Microsoft.Agents.AI.Abstractions/AgentSessionStoreKey.cs#L18-L70).

### F09. Хорошая современная реализация уже защищает replay; нельзя приписывать ей старые пробелы

**S + D — OpenAI.** Retry contracts различают provider safe/unsafe/unknown, abort, streamed emission, local-side-effect veto и stateful requests. Runner запрещает ряд unsafe retries даже при application retry decision и контролирует скрытые underlying SDK retries. JS SessionHistoryTransactionAwareSession требует atomic persistence operationId+history и запрещает same ID/different transaction.

**I — применение:** конкурентное преимущество нельзя описывать как «только у нас UNKNOWN/безопасные retry». Оно может заключаться в едином, публично проверенном runtime contract across harnesses и выбранном deployment. Не копировать частные retry predicates в AE: ordinary one-shot restrictions сохраняются, более широкий retry допустим только по принятому proof.

Источники: [retry safety guide](https://openai.github.io/openai-agents-python/models/#safety-boundaries), [source retry vetoes](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/src/agents/run_internal/model_retry.py#L384-L482), [hidden SDK retry control](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/src/agents/run_internal/model_retry.py#L517-L554), [JS transaction-aware session](https://github.com/openai/openai-agents-js/blob/be4f1f9aa4ad4f03cc5db5fdd57d0d0136923570/packages/agents-core/src/memory/session.ts#L133-L171).

### F10. Durable resume без external-effect idempotency остаётся at-least-once

**D — ADK.** Resume guide прямо говорит о возможном повторе tool executions; непрерывно менять stopped workflow перед resume не поддерживается; custom agents сами обеспечивают resumability. Это контрпример к выводу «framework умеет resume, значит continuation безопасен для любого эффекта».

**I — применение:** extra harness resume capability не активируется автоматически из наличия метода resume. Нужен точный adapter/profile contract для unknown effect, code/version, pending approvals и ownership. Первый G3 может честно поддержать только новые bindings, отказавшись от resume, пока его semantics не квалифицированы.

Источник: [ADK resume, Tool execution behavior и Workflow modification](https://adk.dev/runtime/resume/#how-it-works).

### F11. Telemetry — отдельный канал данных с собственной политикой

**D — OpenAI.** Tracing включён по умолчанию; trace_include_sensitive_data default true, есть отключение, custom processors/redaction. Отключение tracing не удаляет уже buffered data, а explicit flush может отправить их. Это документированное поведение и operator configuration responsibility.

**I — применение:** для библиотеки runtime подключение observation/exporter должно быть явным на composition boundary. Secret/prompt/output minimization определяется до создания spans, а не post-hoc disable после отказа. Не делать tracing вторым неограниченным output/history store. Не утверждать, что «OpenAI безусловно сливает секреты»; источник описывает управляемую feature с настройками.

**Минимальный case:** token-like fixture в error/prompt/tool result отсутствует в default export; cancellation/disable не выдаются за deletion уже экспортированных данных; byte/count bounds продолжают действовать при exporter failure.

Источник: [tracing guide](https://openai.github.io/openai-agents-python/tracing/), [pinned defaults/buffer notes](https://github.com/openai/openai-agents-python/blob/b040da59037b1a34fee3a0dd4da95a571460eb98/docs/tracing.md#L104-L175).

## 4. Что реально сделать лучше в agent-runtime

Ниже **I — engineering proposal**, а не установленное превосходство.

| Обещание | Достаточная библиотечная граница | Как доказать лучшее соответствие нашему scope |
| --- | --- | --- |
| Новый harness не меняет AE policy | Harness-specific adapter → consumer-owned semantic operation capabilities | Changed-file/import check и два реально разных consumers; один без process/PID semantics |
| Минимальная установка механизма | Operations/JSONL/protocol independent tarballs; adapters отдельно | Packed external project без provider/web/native dependencies, imports без effect |
| Provider capability не выдумывается | Explicit descriptor, typed unsupported, qualified tuple | Adapter-name spoof, unsupported optional family, wrong revision; отказ до protected effect |
| Обновление не теряет history authority | Opaque provider binding и отдельная UI projection | Double-history detection; old session/new adapter отказ либо явный migration contract |
| Scope и lifetime не скрыты | Public caller + public implementer obligations | Two tenants, concurrent calls, partial cancellation, borrowed owner disposal cases |
| Безопасный effect path | RS/PA decisions у соответствующих enforcement boundaries | All declared effect paths, revoke-before-dispatch, no implicit approval revival |
| Retry policy не размножена | AE operation authority + provider-local safe behavior в adapter | Unknown ACK не включает одновременно SDK retry и runtime redispatch |

**Новые слои ради этих фактов не требуются.** Большая часть уже правильно отражена в foundation plan. Нужны уточнённые acceptance cases и библиотеки с реальными независимыми consumers. Дополнительный абстрактный AgentBase, universal ModelProvider, generic context bag, глобальный registry или общий provider message domain здесь ухудшат change locality.

Внутри adapter допустим прямой импорт SDK и его DTO. Anti-corruption mapping нужен на границе несовпадающих semantics; механическое копирование каждого поля между пятью одинаковыми DTO не улучшает Clean Architecture.

## 5. Top-3 для реально ещё открытой G3 интеграции

Это **не переоткрытие** уже принятого whole-harness contract и **не** предложение заменить ordinary Codex S1/S2. Выбор нужен только когда продукт решит, какая дополнительная ecosystem family станет первым реальным G3 consumer. Если такого consumer пока нет, G0–G2 продолжаются без выбора и без реализации трёх adapters.

Общий bounded scope оценки: один дополнительный harness, новые bindings, text + function-tool loop, bounded observations, typed failures, explicit cancellation semantics, portable adapter test kit, пример внешнего consumer. Не включены lossless cross-harness session migration, hosted arbitrary tools, sandbox engines, generic workflow engine, fleet, marketplace или native owner implementation. P — новые handwritten production/integration LOC; T — tests/fixtures, отдельно. Оценки не vendor ranking и не measured SLA. LOC confidence **3/10**, архитектурная confidence — колонка У.

| Вариант | Причина выбрать | С / Н / У (10 = выше) | P / T LOC |
| --- | --- | --- | --- |
| **A. OpenAI Agents SDK TypeScript как process-free cooperative harness** | Самый короткий путь проверить, что AE не зависит от Codex/PID, оставаясь в принятом основном языке | **4 / 8 / 8** | **1 200–2 800 / 2 000–4 500** |
| B. Microsoft Agent Framework как managed external harness | У consumer уже есть MAF/.NET/Python agents и требуется их реальное подключение; проверяет более сильную language/process границу | 7 / 8 / 6 | 2 500–5 500 / 3 500–7 500 |
| C. Google ADK как managed external harness | Первый внешний consumer уже использует ADK/Gemini workflows; проверяет mapping event/session semantics и явно ограниченный resume profile | 7 / 7 / 6 | 2 800–6 000 / 4 000–8 000 |

Во всех трёх вариантах reliability оценена для **заявленного bounded promise**, а не для враждебных плагинов. В B/C процесс запускается/контролируется через существующего native custody owner в выбранном profile, а approved Connect direction сохраняется; это не повод строить второй supervisor. Cost не включает релизную поддержку чужих языковых окружений, signing/images, integration credentials и operational runbooks. В B/C эти работы заметно больше, чем видно из LOC.

### Критическая проверка A

- **Сильнейшее возражение:** близость к TS и OpenAI ecosystem даст слишком лёгкую проверку neutrality; provider-shaped DTO могут тихо проникнуть в core.
- **Ответ:** проверяется только reuse operational contract. Model loop и provider history остаются opaque. Packed consumer compile не имеет dependency на agents SDK через public core types.
- **Что опровергнет рекомендацию:** реальному первому consumer нужен Python/ADK/MAF, либо contract всё равно требует provider-specific state в AE, либо unsupported cancellation не удаётся честно выразить.
- **Эксперимент, меняющий решение:** disposable adapter, два последовательных operations и cancel mid-stream; native/process-free false assumptions должны проявиться без внешних эффектов. Это будущий spike, не уже выполненный тест.
- **Критическое ограничение:** process-free cooperative adapter не демонстрирует hostile isolation, native deadlines или устойчивость к event-loop block.

### Критическая проверка B

- **Сильнейшее возражение:** фактически проверяется transport/bootstrap/packaging, а не нужная библиотечная abstraction; scope может разрастись.
- **Ответ:** выбирать B только с настоящим MAF consumer. Не переносить MAF workflows/session store в AE. Клиент/bridge работает через accepted runtime transport/native boundary.
- **Что опровергнет:** B нужен лишь «чтобы показать поддержку Microsoft» без потребителя или выбор exact SDK/language/profile ещё не сделан.
- **Эксперимент:** request accepted → ответ потерян; повторный wake-up не запускает новый external effect. Stop/restart не отождествляются с завершением remote agent.
- **Незакрытая uncertainty:** точная семантика remote continuation и language-specific resource lifetime требует отдельного qualification inventory.

### Критическая проверка C

- **Сильнейшее возражение:** ADK resume/at-least-once окажется несовместим с ordinary one-shot expectations и создаст второй retry owner.
- **Ответ:** initial profile только new bindings, resume capability выключена; external consumer разрешён только с явно выбранным recovery behavior. ADK hooks и auth wrappers не заменяют RS.
- **Что опровергнет:** единственная ценность consumer состоит в opaque resume с произвольными необратимыми tools, а доказать idempotency/query невозможно.
- **Эксперимент:** completed tool + lost result + resumed invocation; adapter не должен выдавать exactly-once или автоматически redispatch прежнюю runtime operation.
- **Незакрытая uncertainty:** code/workflow upgrades и state ownership must be pinned per deployed ADK tuple; Google docs не дают универсальный migration contract.

**Рекомендация исследователя:** A — только при отсутствии заранее выбранного реального ecosystem consumer; B/C получают приоритет при наличии соответствующего consumer. Не делать второй harness сейчас лишь ради абстракции: предусмотренный process-free falsification fixture уже помогает проверить ненужные assumptions в S2.

Первоначальный self-critique дополнен независимыми evidence/architecture/failure reviews; coverage, замечания и повторная проверка находятся в [review record](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-modular-research-review.md).

## 6. Реестр антипаттернов: запоминать причину и предел

| ID | Антипаттерн для нашего проекта | Источник урока | Коррекция и owner |
| --- | --- | --- | --- |
| AP-F01 | Назвать package core, но сделать vendor DTO обязательным для каждого consumer | F01/F03, текущие SDK design tradeoffs | AE owns neutral operational language; DTO внутри adapter |
| AP-F02 | Вынести файлы по папкам, сохранив все heavy deps в базовом install | F02/F03 | Package boundary доказывается isolated tarball install |
| AP-F03 | Определять capability по brand/model name | F04, deprecated ADK fallback | Adapter declaration + qualification; отдельно RS permission |
| AP-F04 | Считать input guardrail разрешением всех последующих effects | F05, documented pipeline scope | RS authorization у реального effect owner |
| AP-F05 | Replay полного transcript плюс remote conversation locator | F06, documented restriction/proposed upstream repair | Один history input owner per adapter profile |
| AP-F06 | Из одинаковой method signature выводить singleton/concurrent safety | F07 | Public lifetime/sharing contract и соответствующие tests |
| AP-F07 | Унифицировать stores только по именам CRUD | F08 | Semantic atomic operations, explicit absent/conflict/unknown |
| AP-F08 | Повторять UNKNOWN ради удобного resume UX | F09/F10 | Existing AE authority и validated safe replay only |
| AP-F09 | Выключать logging после того как secret уже попал в buffer | F11 | Default minimization до recording; bounded explicit exporter |
| AP-F10 | Приписывать framework старый недостаток после исправления | F02/F09/AutoGen status | Pin+date+fact/history/inference labels; сохранять counterevidence |

Эти записи не утверждают наличие соответствующих bugs в agent-runtime. Они превращают источник в review question и конкретный acceptance case.

## 7. Достаточные дельты к плану

1. В existing industry research уточнить AutoGen как historical archived reference, а MAF как актуальный comparator.
2. Добавить F01/F02/F03 как source-backed evidence к уже принятой библиотечной границе — без нового universal core package.
3. Добавить F04/F05/F07 в acceptance выбранного real harness capability: capability declaration, effect-path coverage, sharing/lifetime.
4. Сохранить сильные контрпримеры F09: современные SDK уже имеют replay protection и idempotent session operations; наше отличие надо доказывать на scope нескольких harnesses.
5. G3 choice делать по первому consumer, а не по количеству логотипов. Ничего из этого не блокирует согласованный S1/S2 publication train.

## 8. Что остаётся неизвестным

Не проверены опубликованные package artifacts, benchmark под одинаковым workload, все языковые ports, все security issues, реальные tool side effects и deployment operators. Нет оснований сравнивать проекты единым баллом «надёжность SDK» или обещать превосходство agent-runtime до реализации. Отдельный session method или capability flag не доказывает entire-system guarantee.

Следующая проверка имеет смысл только если её результат меняет реальное G3 решение: exact consumer language, required effect classes, continuation needs, native deployment profile и supported upgrade horizon. Иначе дополнительный framework catalogue даст меньше пользы, чем завершение первых независимых библиотек с contract tests.



## Уточнения после независимой критики

Python OpenAI guardrails/retry evidence не переносится автоматически на TypeScript SDK. JS core dependency и SessionHistoryTransaction capability проверены отдельными sources. Для D3-A выбирается exact TS adapter и отдельно проверяются declared paths. Аналогично MAF Python/.NET не считаются одной идентичной реализацией.

Новые bindings и disabled resume не устраняют скрытые inner tool/model retries. Гарантия ordinary runtime — его собственный protected dispatch/one turn-start; произвольные внутренние effect paths требуют отдельного inventory/qualification. Process-free cooperative A не обещает hard cutoff/hostile isolation, managed B/C имеют другой cost/failure profile.

Тройка G3 — условные ecosystem candidates, не объективные top-3 рынка. AI SDK/OpenHands/PydanticAI исследованы в companion [library research](agent-runtime-library-research.md) и не объявлены хуже: для реального consumer shortlist пересобирается по language, required effect/continuation class и existing dependencies. Нет current consumer — нет искусственного adapter delivery.

Nonsecret runtime/output/diagnostic representation проходит owning PA/RS policy до persistence/export; immutable source для model/view projection означает уже допущенное содержимое. PA credential custody подчиняется своему отдельному контракту. Для remote revoke действуют target fencing/cutoff выбранного profile; caller-side check не обещает instantaneous remote revocation.

## Limitations

No competitor runtime, live provider, native/PostgreSQL failure campaign or comparative benchmark was executed. A source commit or manifest does not establish a released or installed artifact. All proposed experiments remain planned; accepted owner contracts and exact deployment qualification control implementation.

## Nested approval publication and tool-contract consistency — 2026-12-07

Scoped follow-up to F04/F05/F07/F08/F10 and the December 2 approval-state follow-up; no change to historical scores. Runtime's [current greenfield plan](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md) keeps whole-harness adapters and technical operation identity separate from product approvals. Orchestrator's open [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) assigns approval facts to Approval Management, current Run authority to Run Orchestration, and technical checks to the capability-specific enforcement boundary. [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) distinguishes active generations and product authority. No current owner choice to use either Python SDK is implied. F04/F05/F07/F08/F10 are existing framework findings; E4/E5/S5/M5 are existing evaluation criteria, not new finding IDs.

### Partial nested approval settlement (F05, F10; E4/S5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for ownership; nested partial-decision adapter behavior open. P0 before promising resumable partial approvals, late cost in durable approval identity, parent/child projection and checkpoint contracts.

**Evidence:** [OpenAI Agents Python #6475](https://github.com/openai/openai-agents-python/issues/6475), 2026-12-06, reports SDK 0.26.2 and source b5814b41 on Windows with ScriptedModel, streamed/non-streamed and live/JSON resume: rejecting alpha leaves two copies of the same pending beta; subsequent approval refuses, with direct parent tools as working control. [Historical carry-forward](https://github.com/openai/openai-agents-python/blob/b5814b418b6fbd806b68ee9dd1e1c966b949bebf/src/agents/run_internal/turn_resolution.py#L2641-L2674) retains unresolved child requests before collecting fresh ones [at L2928](https://github.com/openai/openai-agents-python/blob/b5814b418b6fbd806b68ee9dd1e1c966b949bebf/src/agents/run_internal/turn_resolution.py#L2928-L2935). Inspected contributor [fork patch 0595147d](https://github.com/jonxsong/openai-agents-python/commit/0595147da78e3c12e528a251f47fec101b505510) and all three changed files of [upstream commit 8432d392](https://github.com/openai/openai-agents-python/commit/8432d392c3053ed91a7472b732a9bd03c25eb357): identify leaf approval and immediate publisher; supersede only carried entries whose publisher returned a replacement result, not an in-flight recovery checkpoint. Upstream tests add sibling reuse of local beta ID, parent completion before child publication, old approval reference, live/JSON and streaming/non-streaming cases. [Current main 7c8a356e](https://github.com/openai/openai-agents-python/blob/7c8a356e462b141acbf0a1e65804a4dc88188d0b/src/agents/run_internal/turn_resolution.py#L2937-L2965) contains the mechanism. Issue still open at inspection; first fixed published release not established. Report/source/test inspected, not independently reproduced.

**Alternatives / critique:** reuse owner-local approval facts and per-action identity, project pending requests by owning child and replace only its established current publication (U9/N8/C3: fits OD-032, recovery still unqualified, narrow adapter test). Simpler: decline partial nested resume for unsupported harnesses, use separate product work/approval boundaries (U8/N8/C2: avoids ambiguous continuation, less flexibility). Diagnosis: ambiguity refusal is protective, not proof of unauthorized action; globally deduping local IDs would lose sibling requests. Necessity: no new global approval store, no SDK object identity as durable product identity, no new public field absent a selected adapter. Smallest falsifier: two children each request beta; reject alpha in first, allow unrelated parent action, restore; one pending beta per child, approving one never acts for other, rejected alpha never executes. Failed child refresh must not silently erase pending work; revoked authority must refuse. Requires supported partial resume, stable owner identity and actual receiver-side approval enforcement.

### Tool discovery freshness after reconnect (F04, F07; E4/M5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove at adapter boundary; open profile-specific refresh behavior. P1 before publishing reconnect compatibility; P0 only if promised safety depends on current tool definition. Late cost in persisted tool binding and approval compatibility.

**Evidence:** [OpenAI Agents Python #6469](https://github.com/openai/openai-agents-python/issues/6469), 2026-12-06, reports SDK 0.26.2 and f5b9a6e8, Windows, MCP 1.30.0/2.3.0, direct stdio call: with cache_tools_list=False, reused client rejects valid new-schema arguments; fresh instance or explicit list works. [Historical source](https://github.com/openai/openai-agents-python/blob/f5b9a6e8a1efd5d8fe8f3407ac1bce84775ae158/src/agents/mcp/server.py#L1601-L1684) validates against remembered tool list; [current main](https://github.com/openai/openai-agents-python/blob/7c8a356e462b141acbf0a1e65804a4dc88188d0b/src/agents/mcp/server.py#L1660-L1692) retains local validation and [connect](https://github.com/openai/openai-agents-python/blob/7c8a356e462b141acbf0a1e65804a4dc88188d0b/src/agents/mcp/server.py#L1381-L1409) does not add the proposed invalidation. Inspected all three files of [proposed automatic invalidation fork 3d198773](https://github.com/jonxsong/openai-agents-python/commit/3d1987732f9113d2eac0045b5ebce11e8a97d228): test covers changed required argument; fake server returns a result without enforcing the schema. [Maintainer discussion](https://github.com/openai/openai-agents-python/issues/6469#issuecomment-7452738828) confirms fix of stale-schema symptom but changed unchanged-schema local error behavior, rejects automatic invalidation; issue closed. Merged [documentation-only PR #6471](https://github.com/openai/openai-agents-python/pull/6471) at [5e4a9ca9](https://github.com/openai/openai-agents-python/commit/5e4a9ca91f98799ecb30c1b6f7a7e19cf750c62d) documents explicit list_tools after reconnect, with context/agent for dynamic filters. Maintainer-reported 32 reconnect cases/four agent runs are not independent tests by this research. No runtime repair release claimed.

**Alternatives / critique:** retain local validation, refresh discovery under current connection and authority before accepting a new direct call (U9/N8/C3: natural adapter lifecycle, real provider behavior unproved, bounded refresh). Simpler use fresh adapter/explicit discovery or disable continuity for unsupported servers (U8/N8/C2: fewer lifecycle assumptions, loses transparent reconnect). Diagnosis: cache disabled does not mean no validation cache; skipping validation is not equivalent to refreshing and schemas are not grants. Necessity: do not add a global tool registry or reconnect-triggered blind retry. Minimal falsifier: A requires old arg, replace with B requiring new arg; a late A discovery cannot replace B, valid B call admitted only with current authority; changed operation requires appropriate approval, lost A result stays ambiguous. Include unchanged schema and stale/disallowed calls; no automatic replay of effects. Prerequisites: selected adapter, identity/compatibility semantics and existing effect admission.

### Advertised versus returned MCP value (F04, F08; E5/M5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question needing targeted research before typed MCP output consumers; no change to existing generic operation lifecycle. P1 for published typed adapter contract, P0 only where a required result guarantee depends on it. Late cost in persisted output encoding and consumer-visible result schema.

**Evidence:** [Pydantic AI #16400](https://github.com/pydantic/pydantic-ai/issues/16400), 2026-12-07, reports slim 2.79.0/harness 0.79.0, FastMCP 4.2.5/MCP 2.3.0: CodeMode describes object result while actual call returns string. [Current db81a3f9 get_tools](https://github.com/pydantic/pydantic-ai/blob/db81a3f9b83c15120a202f648125db932f3e8309/pydantic_ai_slim/pydantic_ai/mcp.py#L1580-L1615) keeps outputSchema, while [result mapping](https://github.com/pydantic/pydantic-ai/blob/db81a3f9b83c15120a202f648125db932f3e8309/pydantic_ai_slim/pydantic_ai/mcp.py#L2343-L2358) unwraps a sole result key under the structured-content conditions. [Return-schema contract](https://github.com/pydantic/pydantic-ai/blob/db81a3f9b83c15120a202f648125db932f3e8309/pydantic_ai_slim/pydantic_ai/tools.py#L1008-L1014) describes tool return value. [Related #11420](https://github.com/pydantic/pydantic-ai/issues/11420) reports the reverse ambiguity for genuine object with one result key; both belong to one finding. Automated [upstream triage](https://github.com/pydantic/pydantic-ai/issues/16400#issuecomment-7471156710) recommends matching transformation and retaining definitions, but no reviewed fix/test patch or released repair located in this batch. Report/source inspected; upstream test not inspected, no independent reproduction.

**Alternatives / critique:** preserve wire value and advertised schema at selected MCP adapter by default (U8/N8/C2: small, avoids inferred unwrap, may not match a selected harness's convenience API); if normalization is necessary, use one adapter-local transformation for schema and actual output with explicit supported wrapper semantics (U8/N8/C4: improves ergonomic fit, references/union/error shapes require testing). Diagnosis: an intentional wrapper is not equivalent to a genuine object, opt-in return-schema use is not universal; output type disagreement is not proof of unsafe authorization. Necessity: no universal serializer or new schema protocol; keep harness-internal types private unless a consumer contract requires them. Minimal falsifier: primitive wrapped result and genuine one-field object, plus list, referenced schema and error/mixed content. For each supported shape, advertised type agrees with returned value after restore, no silent coercion of ambiguous data, unsupported shapes reported honestly. Requires selected typed consumer, exact MCP SDK/server and compatibility fixture; production/test LOC unknown until selected. No production change or adoption authorized.

**Contributor patch cross-check:** [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273) at b0f235b20de215a236a09c5fad1c156c5be9314d has a separate disposable PostgreSQL cross-boot claim/proof-binding test, explicitly not the M08 oracle and not a real MCP call. [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159) at 2935ddeaf8d769cf327390aeaad0c939cc455d2a adds a TEST-only PostgreSQL publisher killed after commit and checks retained publication/disable/remove receipts after restart. Useful evidence for durable owner boundaries, not evidence of nested approval publication, tool discovery or output-schema qualification. No product proposal or second ownership path added.

## Tool outcome classification across presentation replay — 2026-12-14 UTC

### F04/F08 / E5/M5/S4 — a preserved tool payload is not a preserved outcome

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Refines existing adapter contract findings, already covered/prove for owner truth, open for any selected AG-UI-like bidirectional adapter. P1, conditional P0 if classification is used to authorize a protected continuation or completion. Late exposure: typed tool-result semantics, call occurrence identity, compatibility and replay trust. Research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/commit/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7); prior unmerged study [4d1bfb8c](https://github.com/agent-teams-ai/engineering-research/commit/4d1bfb8c3c96d1e5d1be4809adee50459b8567d4).

**Diagnosis challenge.** [Microsoft Agent Framework #10756](https://github.com/microsoft/agent-framework/issues/10756) reports Windows/Python 3.12.13, core 1.27.0, ag-ui 1.8.2 and Bedrock 1.0.0b261112; reporter ran a local conversion showing error becomes success while textual result remains. Current and reported main [b9385bb7](https://github.com/microsoft/agent-framework/commit/b9385bb774ec1d3a19d736606c38618cc4c75f21): [AG-UI inbound L927–943](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/ag-ui/agent_framework_ag_ui/_message_adapters.py#L927-L943), [L1094–1112](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/ag-ui/agent_framework_ag_ui/_message_adapters.py#L1094-L1112) omit exception; [outbound L1340–1347](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/ag-ui/agent_framework_ag_ui/_message_adapters.py#L1340-L1347) omits error; [Bedrock L672–677](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/bedrock/agent_framework_bedrock/_chat_client.py#L672-L677) derives status from exception presence. Core [serialization L1938–1939](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/core/agent_framework/_types.py#L1938-L1939) redacts exception to a fixed marker, deliberately retaining classification. Both production/test patches of contributor fork [e7c365c1](https://github.com/chuzhitairan/agent-framework/commit/e7c365c18757d30caedeb4b5e9c55b43b5938d5c) inspected, one commit ahead of reported base. Outbound fixed marker and inbound string extraction, three tests for redacted failure, empty exception, success with error-worded text, non-string value and mixed calls. Contributor [reports](https://github.com/microsoft/agent-framework/issues/10756#issuecomment-7687874044) 1928 passed/18 skipped, not independently run. No upstream PR or released repair established. Candidate intentionally treats non-string error as absent; that may be defensible only for a declared validated protocol profile, not for owner proof of success from malformed or old clients. It does not fix separate [approval snapshot construction L2330–2355](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/packages/ag-ui/agent_framework_ag_ui/_agent_run.py#L2330-L2355), which also omits classification. No secret-disclosure, authorization bypass or actual incorrect external effect is established. Redacting the exception does not sanitize arbitrary result payloads.

**Necessity challenge.** Accepted Runtime [ADR-0091 L129–144](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#L129-L144) separates observed outcome and durable attribution and explicitly says unknown control outcomes never become success. Preservation of typed tool outcomes through a presentation bridge is a proposed application of that principle, not a quoted ADR requirement. Actual [Orchestrator #100 API patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e/packages/contexts/execution-observation/src/features/sandbox-activity/application/create-activity-api.ts) snapshots/whitelists authorized reads; it is not a typed result round-trip proof. A: retain owner-produced typed result as truth, map supported error classification independently of redacted payload and preserve exact call/occurrence; fail or mark unknown on an incompatible representation instead of upgrading to success (U9/N8/C2, small conditional adapter witness, actual protocol contract required). B: initial read-only projection or explicitly unsupported history reimport, with owner result lookup rather than trusting presentation snapshots (U8/N9/C1, less portable but no bidirectional loss assumption). No change if no such bridge is supported; no new protocol field or shared error service. LOC/days unknown until chosen profile. Current Runtime pause respected.

**Smallest falsifier:** synthetic two tool calls with identical displayed text, one verified failure and one success; serialize, reconnect/replay through the chosen adapter and compare typed outcomes and exact call identity at consumer, including approval snapshot route only if supported. No raw diagnostic disclosure, no conversion of missing/malformed status into owner-confirmed success; explicit unsupported/unknown is acceptable when declared. A fake effect counter must not infer an authorization or new action from presentation. Prerequisites: selected bridge/version and owner result contract; no provider credentials. Two self-critique passes; no independent approval or product qualification.

## Persisted profile validity versus live readiness — OpenHands SDK 2026-12-14 UTC

### F04/F08 / E1, E5, M5 — a successful profile write must not create structurally unloadable configuration

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Minimal high-confidence proposal for owner review: a scoped round-trip witness, not new model validation architecture. P1 for saved configuration/readback and recoverability; conditional P0 only for profiles whose failure prevents recovery of a promised critical execution. Late exposure: public provider/profile identity, durable schema/codec and distinction between configuration validity and present availability. SDK component only; not OpenHands product/enterprise.

**Report:** [OpenHands SDK #7555](https://github.com/OpenHands/software-agent-sdk/issues/7555) reports Linux/Python 3.13, main [512d977f](https://github.com/OpenHands/software-agent-sdk/commit/512d977f2915c0911ad9028a6dcae691ca94dcf6) with fake login, no provider call: POST of a subscription profile with a cross-provider ID or an ID containing whitespace returns 201, GET returns 400 and list retains the profile. Author reports two fresh runs and prior baseline e23ef9f; [saved evidence tree](https://github.com/enyst/openhands-evidence/tree/5062c5d36eda17835c043680ce392b7547cf77e7/software-agent-sdk/bugs/2026-12-14/subscription-profile-save) is linked by author, not independently executed. No issue discussion returned. This is structural non-round-trip, not a proven billing, credential or data breach.

**Source-inspected:** current SDK main [07323dd5](https://github.com/OpenHands/software-agent-sdk/commit/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279); [LLMProfileStore.save L250–336](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/llm_profile_store.py#L250-L336) writes a serialized config with atomic file replacement but no corresponding subscription model-ID check. [load L355–398](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/llm_profile_store.py#L355-L398) delegates to LLM.load_from_json; [LLM subscription branch L3701–3708](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/llm.py#L3701-L3708) invokes [subscription construction L912–953](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/auth/openai.py#L912-L953), which refreshes/loads credentials before calling create_llm. The [profile vendor field](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/llm.py#L333-L338) already restricts the vendor to OpenAI or absent. [OpenAI construction L784–800](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/auth/openai.py#L784-L800) normalizes prefix, rejects invalid syntax, and checks credentials when they are not supplied. The actual load path may fail for absent login before reaching syntax validation. Atomic persistence alone does not establish validity.

**Candidate and tests inspected:** open [#7557](https://github.com/OpenHands/software-agent-sdk/pull/7557/files), exact [89ae775d](https://github.com/OpenHands/software-agent-sdk/commit/89ae775d83376c8d763d21821adae5d7227c4923), all seven patches. Shared pure normalization helper at save/load construction rejects malformed subscription IDs before saving, while retaining the existing runtime credential check. Tests cover rejected create/no list entry/404, pure normalized valid and invalid IDs, and default seed listing. The seed patch catches Unprocessable but still returns default profile reference; test explicitly asserts that reference with an empty store, so a 200 agent-profile listing is not proof that its referenced profile exists. No test in this patch explicitly checks preserving an existing valid profile on rejected overwrite or recovery of previously invalid persisted profiles. Author reports test and live-server results; not independently run. No review threads returned; no merged or released fix established.

**Critique 1:** an unreadable profile can also result from unavailable credentials or remote service, and intentional dangling references may be valid for display. The current store already separates provider-connection credentials from persisted config and offers resolve-at-use. A syntactically valid ID is not evidence the subscription supports that model, nor is temporary unavailable authentication a reason to destroy saved configuration. The shared helper addresses deterministic syntactic mismatch only; does not prove complete schema round-trip or live readiness.

**Critique 2:** Runtime current main [d885694b](https://github.com/agent-teams-ai/agent-runtime/commit/d885694b5cabe1f09b3df9f137b36cedd23ff8a4), [S2 L250–302](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L250-L302) separates durable binding profile identity/revision, concrete provider release, and claim evidence. Current [Orchestrator runtime boundary L205–250](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/architecture/runtime-boundary.md#L205-L250) refuses to equate cached model inventory/authentication with current execution proof. Actual merged [Orchestrator #171 runtime-boundary patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files), exact head [c3fb4e2d](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/c3fb4e2d33170a6f1724534e687077a8e04f9af6), corrects context application implementation status and preserves readiness vs evidence; no profile validation implementation or test in that scoped patch. Current product profile owner must decide which configuration is accepted; Runtime retains adapter capability/effective release checks. Do not add a shared vendor catalog, duplicate profile store, protocol field or a provider-call gate.

| Alternative | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Keep owner codec and adapter boundary, qualify deterministic configuration write/read round-trip separately from runtime availability; reject invalid replacements before committing | 9 | 8 | 2 | High fit with existing identity/revision, modest witness; not a proof of every provider or persisted format. |
| Restrict first profile to already supported exact configurations, no custom model ID persistence unless owner selects it | 8 | 9 | 1 | Simple no-change/narrow profile when flexibility is not required; cannot promise arbitrary provider configuration. |
| Validate every saved config via a live provider call | 4 | 5 | 4 | Network/credential dependency, mutable availability and potential spending; not necessary for deterministic syntax or codec proof; reject as default. |

**Smallest falsifier:** disposable selected profile store; write supported A and read it after restart, attempt structurally invalid replacement for the same identity, verify typed refusal plus retained A/revision and no new durable entry; simulate temporarily unavailable credentials for a structurally valid configuration, ensure declared configuration readback/explicit unavailable readiness is distinguishable from corruption, and verify missing referenced profiles are not runnable. For supported custom IDs include provider-specific valid control; no external provider call. Prerequisites: selected profile codec, owner/adapter boundary, documented allowed configuration and readiness semantics. If no custom profiles are admitted, retain restricted scope rather than add new features. P/T/days unknown until coverage and concrete profile chosen; ordinal U/N/C not probabilities or approval.

Two author critique passes completed; independent review pending. No upstream/product tests executed or production changes. Research remains advisory.

## Routed auxiliary model recovery versus main model recovery — OpenHands SDK, 2026-12-14 UTC

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing F04/F08, E1/M5/P3/S4. P1 before freezing a supported auxiliary-model configuration codec; conditional P0 only before promising recovery of that configuration. Distinct from #7555's syntactically invalid profile save: this concerns a previously valid nested configuration losing its effective meaning. Late exposure: persisted configuration identities, codec compatibility and credential ownership, not the choice of model router.

**Reported:** SDK [#7550](https://github.com/OpenHands/software-agent-sdk/issues/7550) and Canvas [#20618](https://github.com/OpenHands/OpenHands/issues/20618). Docker latest (unresolved image digest), Linux local conversation, multiple available profiles with LLM condenser. Reporter observed main model requests working, condenser failing with model=router, and a single-profile control working; the alternative “Unable to compute forgotten events” error is not established as the same cause. No SDK issue comments returned at inspection.

**Source:** public SDK main [07323dd](https://github.com/OpenHands/software-agent-sdk/commit/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279), [condenser L54–64](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L54-L64) declares base LLM; [L261–263](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L261-L263) calls its own model. [Router L33–55](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/router/base.py#L33-L55) contains route table; [L84–99](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/llm/router/base.py#L84-L99) performs specialized validation; [Agent L253–278](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/agent/base.py#L253-L278) reconstructs the main router from dictionary fields, not the condenser; its nested call does not forward validation context. This supports the reported shape-loss mechanism, not proof of every installation.

**Candidate patches/tests:** all two [#7549 files](https://github.com/OpenHands/software-agent-sdk/pull/7549/files), [e549a2e3](https://github.com/OpenHands/software-agent-sdk/commit/e549a2e3ef6d1d205ebab028bdbcf4375ea3ed16), change the annotation to SerializeAsAny and reconstruct router by presence of route fields. Eight tests inspect structural round trips, mode, nested model fields, last route, plain control and stream behavior; no legacy missing-table or cipher-context test. All four [#7506 files](https://github.com/OpenHands/software-agent-sdk/pull/7506/files), [115fba3c](https://github.com/OpenHands/software-agent-sdk/commit/115fba3c249e197720ee0f75bc51b262791eb8b8), also forward context and reconstruct legacy bare-router condenser from the main router, preserving usage ID/stream. Five tests cover new/legacy, plain, and fake cipher keys. All three related [#7468 files](https://github.com/OpenHands/software-agent-sdk/pull/7468/files), [164322b7](https://github.com/OpenHands/software-agent-sdk/commit/164322b7c0138e06c2a12a00652048cd000b8cc4), cover context propagation including disk resume of main router (condenser in one test is a plain LLM); not a full condenser repair. All three open; the [v1.69.0 release notes](https://github.com/OpenHands/software-agent-sdk/releases/tag/v1.69.0) dated December 12 do not list these candidates; this is release-note evidence only, not a complete tagged audit. First released fix unknown, no tests independently run. #7498 discovered as another approach but not patch-inspected/admitted here.

**Critique 1:** the wider #7506 repair checks missing route table and equal model name, then copies main router. This cannot establish that a previously independently configured router had the same routes, policy or credential authority: a valid legacy shape can be indistinguishable after loss. Its fixtures use default/shared routing and assert fake-secret decode, not independent historical selection or revoked routes. No actual unauthorized model use, data loss beyond reported config shape, or billing violation is established. Reject guessing lost independent config solely from a display/model identifier. Preserve the counterevidence of working main route and single-profile mode; no new generic serializer is needed.

**Critique 2:** Runtime current main [d885694b S2 L273–319](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L273-L319) separates profile revision, concrete provider release, preparation digest, canonical codec and credential custody; no secret inventory in state snapshots. Actual paused Runtime [#180](https://github.com/agent-teams-ai/agent-runtime/pull/180/files), [0ad9087a](https://github.com/agent-teams-ai/agent-runtime/commit/0ad9087a43565d6ee776df7630b33bc5ba17eee5), two scoped patches inspected: route-selection-owner declares a curated read/control/dispose surface with explicit endorsement revision, and curated-composition-surface.test verifies public exports/type privacy via API Extractor. Neither proves auxiliary profile codec recovery or credential validity. Runtime pause remains; research only. If an external whole-harness owns condensation, this is a capability/refusal qualification at its existing adapter boundary, not a mandate to own its internals or to implement a new auxiliary route feature.

| Alternative | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Keep existing owner profile/release/credential boundaries; where independent auxiliary routing is supported prove its explicit effective configuration on save/reload, refuse ambiguous reconstruction | 9 | 8 | 2 | Strong fit and narrow acceptance witness; requires actual selected codec, not proof of all providers. |
| No change: supported fixed single-profile or documented inherited auxiliary model only | 8 | 9 | 1 | Simplest within narrower selected profile, cannot promise independent routing. |
| Infer lost auxiliary route table from main model identity | 3 | 4 | 3 | Convenient for documented inherited legacy case only; unsound default for independent routing; reject general fallback. |

Disposition: minimal conditional acceptance proposal for owner review; no unresolved architecture choice admitted here, owner chooses supported scope. P/T/days unknown until actual owner profile and codec selected; no estimates asserted. **Smallest falsifier:** synthetic profiles A/B with independently configured auxiliary B (and inherited A control), persist/reload twice, force a summary through fake adapter after ordinary work on A; check correct route, revision and typed result with no credential in ordinary snapshot. In a deliberately ambiguous legacy record or revoked B, verify explicit refusal/unavailable, no silent call to A or another route and no lost committed history. Prerequisites: supported independent auxiliary configuration, fake provider/credential owner and declared recovery semantics. If absent, retain narrow/no-change scope. Two author critique passes above; no independent review, E2E, production or paused Runtime changes.
