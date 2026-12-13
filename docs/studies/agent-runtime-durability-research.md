---
id: research.studies.runtime-durability
type: study
status: active
owner: research/maintainers
summary: Dated durability evidence and external-effect limits with retained Runtime applicability.
---

# Agent Runtime Durability Research

## Import provenance and applicability

Imported into the central draft on 2026-11-04 from [the exact Runtime source](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-durability-research.md). Original stable ID: `evidence.agent-runtime.modular.durability`. Original SHA-256: `aec3a96e409a501a573afab2bf6c9cd9ed65059a69f83f1f13f5dc8b197dc3a0`. The [unchanged original bytes](../../evidence/imports/agent-runtime/agent-runtime-durability-research.md) and [manifest](../../data/import-provenance.json) retain the former metadata and source identity.

**The original dates, upstream versions, defect status and review limitations below are unchanged. This is not a November upstream re-audit.** Sections referring to Runtime choices, delivery slices, proposed tests or acceptance are historical owner-specific applicability, not central policy. Their current decisions remain in Runtime. The maintained central document has a new catalog ID; K/MR/GP lesson identities and original heading anchors remain intact. Product source bodies are retained for historical continuity; their maintained notices route readers to the central draft. Publication and reciprocal-route evidence are recorded in the [migration ledger](../methodology/research-migration.md).

## Observed target

Primary-source research dated 2026-10-27, baseline `c59fe8364071530d09b48eda47d41620f3f59c25`; exact upstream source identities and limits are recorded below. Related synthesis: [Agent Runtime Modular Research](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-modular-research.md).

## Method

Static source, manifest, official documentation and selected change-history review. Source facts, documented limits, historical fixes and our engineering inferences are distinguished below. Independent critiques and dispositions are retained in the [review record](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-modular-research-review.md).

## Results

Дата чтения источников: **27 октября 2026**. Основа нашего проекта: branch `docs/architecture-program-v3`, HEAD `c59fe8364071530d09b48eda47d41620f3f59c25`, PR #235. Прочитаны greenfield foundation plan, foundation decisions/review, существующий industry research и Engineering Quality Standard; это **дельта**, а не новый конкурирующий план.

**Метод:** чтение официальной документации, package manifests, публичных исходников и diff исправления. Чужие runtime-тесты здесь не запускались. Утверждения имеют статусы **S** (исходники на SHA), **D** (документированная семантика), **H** (подтверждённый исторический дефект, исправленный в проверенном HEAD), **I** (наш инженерный вывод), **P** (план проверки). Rolling docs описывают состояние страницы при чтении; package version из manifest не означает, что именно этот HEAD опубликован stable release.

## 1. Что уже принято и не переоткрывается

- Смысловые owners: Agent Execution (AE), Provider Access (PA), Runtime Security (RS), Runtime Configuration (RC). Operations — reusable mechanism внутри AE, не новый context.
- Первый ordinary S2 использует **PostgreSQL**. SQLite остаётся в более широкой local/desktop foundation; выбор SQLite вместо S2 здесь не предлагается.
- S2 unknown claim не разрешает workload start или automatic mutation/claim retry. Сохраняются ровно предусмотренные S2 bounded identity/settlement/terminal observations; readback не даёт права launch. Новый wrapper не вводит свой recovery path и не ослабляет контракт.
- Runtime исполняет технические операции; teams/tasks/business workflows принадлежат consumer. Temporal/Restate не получают runtime scheduler, private storage tables, custody или право повторить неизвестный эффект.
- Existing native lane сохраняет physical custody; Temporal heartbeat или Restate attempt signal не являются physical-stop receipt.
- Public required ports уже имеют implementer contract. **Private S2 joined storage conformance остаётся private.** Отдельный public kit возможен только для объявленного public API и реального external consumer.

Источники: foundation plan §§3–4, 6.2, 7.3; decisions/review §§1–1.1; architecture-program-plan invariant на строках 195–196. При несовпадении будущего выбранного профиля с этими решениями нужен scoped successor, а не незаметная замена defaults.

## 2. Точный source snapshot

| Проект | Проверенный commit | Версия в прочитанном manifest | Что реально изучено |
| --- | --- | --- | --- |
| LangGraph Python | `858891aaa164ebdacf33b8f5e7f88b38b9132211`, 26.10.2026 | `langgraph 1.2.18` | package dependencies, checkpoint base, public conformance README, fix #9406 |
| Temporal TypeScript SDK | `211c365b8d0e389ffae839b65e46d674d7241c68`, 27.10.2026 | `1.24.0` | workflow/worker manifests и дерево subpackages; официальные semantics docs |
| Restate TypeScript SDK | `b1080a11984b35419e0e825a0e82bc17c656a22d`, 20.10.2026 | `1.17.4` | SDK/core split, public exports/API checks, Context и Request |
| Restate server | `d188f08a3baff61ed3f8892491054ab76a3697be`, 27.10.2026 | не проверялась | Зафиксирован HEAD; server implementation не аудировался |

Они выбраны как разные механизмы: LangGraph — agent/graph orchestration; Temporal — durable workflow; Restate — durable services/objects. Это не рейтинг популярности и не список одинаковых взаимозаменяемых продуктов.

## 3. LangGraph: независимые библиотеки и две разные границы replay

### 3.1 Полезная находка: conformance как самостоятельный продукт

**S.** `langgraph-checkpoint-conformance` — отдельная библиотека, проверяющая контракт checkpoint implementations: сохранение данных/метаданных, namespace isolation и incremental updates. Обязательные base capabilities отделены от optional extension capabilities; отсутствие override optional метода приводит к пропуску его тестов. [LG1]

**I для нас.** Публичный adapter contract должен поставляться с исполнимым способом проверить существенные guarantees. Это сильнее одного интерфейса TypeScript: структурное совпадение не доказывает правильные failure outcomes. Однако мы не копируем всю чужую матрицу. Для нашего уже public required port нужны независимые cases; public portable kit выпускается только при отдельном ecosystem promise. Private S2 kit не становится публичным из-за наличия аналогичной библиотеки у LangGraph.

Отдельное полезное различие: декларация capability и доказательство её поведения. «Метод override-нут» годится для выбора группы тестов, но не является доказательством guarantees. У нас capability profile должен приводить к обязательным rejecting cases и явно названным unsupported outcomes. Это наш вывод, **не утверждение о дыре** в LangGraph: их suite именно тестирует реализацию.

### 3.2 Package boundary не означает отсутствие semantic coupling

**S.** LangGraph отделяет runtime, checkpoint interfaces, конкретные storage adapters, SDK и prebuilt components. При этом package `langgraph` напрямую зависит от `langchain-core`, `langgraph-checkpoint`, `langgraph-sdk` и `langgraph-prebuilt`; checkpoint base использует `RunnableConfig` из `langchain_core`. [LG2, LG3]

**I для нас.** Это показывает реальный tradeoff удобства установки и ecosystem integration. Нельзя объявить LangGraph «монолитом», но количество его libraries не означает полностью независимую semantic surface. Наш внешний consumer Operations не должен получать обязательные Host/provider/SDK dependencies только ради одной durable operation. Для package review проверяем dependency closure, public declarations и executable entry point; не просто размер tarball. Уже принятая outward composition сохраняется.

**P.** Consumer устанавливает один operations tarball с минимальными required ports; отдельный packed implementer project определяет свою реализацию порта; отсутствие Host/native runtime в import closure проверяется реально. Browser/offline обещание проверяем лишь у packages, чей профиль его действительно заявляет.

### 3.3 Новый подтверждённый исторический кейс: pause превратился в ошибку

**H + S.** Commit #9406 исправил два связанных поведения. `GraphInterrupt`/`GraphDrained`, приходя как исключения из tool, ранее превращались в `tool-error`; исправление отделяет paused control flow от failed execution. Второй fix исключает `StreamToolCallHandler` из механизма, который переводил каждый node в streaming mode: в описанном regression case `@task` внутри subgraph возвращал `None`, когда включался tools stream. Diff содержит отдельные regression tests для обоих случаев. В проверенном HEAD исправления уже есть. [LG4]

**I.** Это два конкретных антипаттерна для нашей памяти:

1. Транспорт/observer строит terminal outcome из класса generic exception, не учитывая owner state.
2. Подключение read-only observation меняет execution mode, возвращаемый результат или scheduling semantics.

Достаточная дельта к существующим F02/F07: deterministic fixture «тот же harness task с observation off/on, с pause/drain/resume» с фиксированными clock/IDs/provider responses, одинаковыми принятыми inputs и достаточными budgets; сравнить canonical decisions/result и authorized dispatch/effect counts. Не требовать равной wall-clock latency, scheduling или одинакового terminal outcome при различающихся deadline/overload conditions. Допустимы trace overhead и drop из явно lossy telemetry; недопустим новый dispatch, исчезнувший task result или ложный failure. Для нашего output-stream profile pause имеет собственный статус/continuation; generic adapter не придумывает `completed` только потому, что upstream stream закрылся.

**Что не доказано:** что LangGraph сегодня продолжает этот дефект; что все callback architectures плохи; что exception-based internal control flow всегда недопустим. Наше требование относится к сохранению смысла при пересечении границы.

### 3.4 Урок persisted-code compatibility

**D.** LangGraph по умолчанию применяет текущий deployed graph к сохранённым threads. Старые node names и state schema становятся persisted compatibility surface; rename/remove node, на котором остановлен thread, может сломать resume. Встроенное обновление topology не равно pinning старой business logic. [LG5]

**I.** Для нас это поддерживает уже выбранное разделение execution tuple, storage format и shared schema. «Package minor» и «объект успешно декодирован» недостаточны для восстановления. При paused operation должны сохраняться именно нужные identifiers/decoders/recovery capability по нашему owner contract. Новый rename не принимается автоматически как косметический refactor.

### 3.5 Checkpoint modes и граница обещания

**D.** У LangGraph есть `exit`, `async`, `sync` persistence; durability/latency различаются. Pending writes позволяют не повторять уже успешно завершённые sibling tasks после ошибки super-step. Time-travel replay из старого checkpoint повторно выполняет последующие LLM/API вызовы. [LG6] Interrupt-resume начинает node заново; внешние эффекты до interrupt требуют идемпотентности/правильного разбиения. [LG7]

**I.** Operational recovery, user-requested fork/replay и ordinary retry нельзя скрыть за одним `resume()`. Наш профиль уже ограничивает one-shot operations; перенос возможностей graph replay требует отдельной операции с новой явно разрешённой business intent и сохранением prior effect uncertainty. `sync` checkpoint не закрывает внешний effect/commit gap.

## 4. Temporal: хороший пример library split, но workflow не заменяет AE

### 4.1 Пакеты следуют среде исполнения

**S.** SDK разделяет `workflow`, `activity`, `worker`, `client`, `common`, `testing` и другие subpackages. В проверенном manifest `workflow` не зависит от `worker`; `worker` собирает workflow/activity/client/core-bridge и технические зависимости. [T1, T2]

**I.** Это подходящий ориентир для «наружная composition знает конкретику, переносимая логика не импортирует host». Не нужно переносить точные названия/число пакетов; полезна асимметрия зависимости. Host способен собирать heavy dependencies, semantic library — нет.

### 4.2 Три разных guarantees

**D.** Workflow replay проверяет историю команд и требует deterministic workflow code; внешние I/O и LLM calls выносятся в Activities. Изменение последовательности replay commands нуждается в versioning/patching либо соответствующей worker-version strategy. [T3] Идемпотентность внешнего Activity effect обеспечивается принимающим сервисом, а не магией Activity API. [T4]

**D.** Cancellation cooperative: Activity получает сигнал через поддержанную SDK/heartbeat semantics и может его игнорировать. Timeout и завершение Workflow не равны физической остановке произвольного внешнего процесса. [T5]

**I.** Если consumer выбирает Temporal, Workflow владеет business progression; Activity обращается к public runtime API. AE продолжает владеть operation identity, dispatch claim и admission. Повтор Activity не получает право запустить новый operation ID при неизвестном исходе прошлого. Native stop/custody остаётся в нашей existing lane.

### 4.3 Ограничения — аргументы за bounded representation

**D.** У Workflow history есть limits; документация рекомендует учитывать количество Events, размер history и incomplete operations. Для длинных процессов предусмотрен Continue-As-New. [T6] Это deliberate bounded-resource design, а не «Temporal не масштабируется».

**I.** Consumer workflow history не должен становиться копией каждого agent token, полного artifact и private runtime row. Хранить business state и ссылки на owner receipts; output/body/artifacts остаются в выбранной owner boundary. Если telemetry теряется, она не удаляет canonical result. Уже существующие output/retention contracts достаточны; новый глобальный event store не нужен.

## 5. Restate: что полезно и где появляется скрытая цена

### 5.1 SDK/core и технические subpaths

**S.** `@restatedev/restate-sdk` зависит от отдельного `restate-sdk-core`, имеет `fetch`, `lambda`, `node` subpath exports; package scripts отдельно проверяют exports/type resolution и API surface. Request различает стабильный invocation id и attempt-specific headers/signal. [R1, R2]

**I.** Runtime public identity и конкретная попытка соединения действительно разные contracts. Для нас opaque operation/generation/host incarnation не смешиваются; curated exports + packed import checks предотвращают случайную публикацию private graph. Один package с несколькими правильными subpaths иногда лучше трёх пустых libraries — решение зависит от независимого потребления, platform dependency и release policy.

### 5.2 Source-подтверждение внешнего crash window

**S.** В SDK `Context.run` прямо описан случай: операция успешно выполнилась, но запись результата ещё не стала durable; после сбоя действие может выполниться повторно. [R2] Это точная граница guarantees, которой marketing-style «exactly once» нельзя заменять semantics.

**I.** `ctx.run(() => arbitraryTool())` не снимает обязанности effect owner. Для queryable/idempotent external system сохраняется исходная effect identity; для irreversible non-idempotent unknown сохраняется uncertainty и разрешённый recovery path. Новые S2 mutation retries или readback, дающий dispatch authority, не добавляются; owning bounded settlement observations остаются разрешёнными по точной S2 таблице.

### 5.3 New delta: serial object + циклические ожидания

**D.** Exclusive handlers одного Virtual Object serial; shared handlers имеют read-only state access. [R3] Официальный service communication guide предупреждает о deadlock при цикле request/response exclusive handlers A→B→A. [R4]

**I.** Если будущий consumer связывает teams/agents через keyed workflows, нельзя держать exclusive handler, ожидающий ответ от участника, который должен получить тот же lock. Аналогично approval/cancel/control должны иметь независимый разрешённый путь progress. Для нашего bounded runtime это не повод добавлять actors; это rejecting scenario конкретного будущего wrapper.

**P.** Consumer создаёт две keyed workflows, которые ожидают друг друга; выбранный product flow должен либо запрещать такой synchronous cycle, либо выражать его как durable message + явно обработанное ожидание. Проверяется cancellation и конечный backlog при этом цикле. Этот тест не переносится как mandatory ordinary S2 gate без такого consumer.

### 5.4 Retention и code pinning

**D.** Restate deployment pinning держит ongoing invocation на исходном immutable endpoint; shared Virtual Object state всё равно переживает deployments и требует совместимой schema. Длительные handlers заставляют сохранять старые deployments. [R5] Ingress idempotency keys deduplicate в установленном retention window; автоматически назначенный key одного запроса не дедуплицирует два независимых клиентских запроса. [R6]

**I.** Default retention внешнего engine нельзя автоматически принять за наш product replay horizon. Наличие durable outer workflow не разрешает удалить runtime cleanup/reconciliation capability. Pinning части системы не закрепляет все mutable shared data или PA/RS authority навсегда.

## 6. Реестр конкретных антипаттернов и переносимых плюсов

| ID | Наблюдение | Статус | Применение в нашем плане |
| --- | --- | --- | --- |
| D-LG-01 | Interrupted/drained tool отражался как failed | H, исправлено в #9406 | Explicit lifecycle outcome и pause/drain stream fixture |
| D-LG-02 | Подключённый observer менял streaming execution и task result | H, исправлено в #9406 | Observation off/on parity по canonical behavior |
| D-LG-03 | Persisted node name становится runtime compatibility surface | D, design tradeoff | Execution/profile/schema compatibility отдельно от package SemVer |
| P-LG-01 | Standalone checkpoint conformance | S, сильная находка | Узкий portable kit только для объявленного implementer API; private S2 kit сохраняется |
| P-LG-02 | Pending writes сохраняют завершённые части super-step | D, сильная находка | Не повторять known settled work; не импортировать graph super-steps в ordinary engine |
| P-T-01 | Workflow package не зависит от worker | S, сильная находка | inward dependency и outward heavy composition |
| D-T-01 | Cancellation не доказывает termination чужого I/O | D, scope limit | Не выдавать signal/timeout за native release receipt |
| D-R-01 | External effect + journal commit имеют crash gap | S, documented limit | Unknown остаётся unknown; downstream idempotency/query authority |
| D-R-02 | Exclusive keyed handlers допускают cyclic wait deadlock | D, documented tradeoff | Future consumer integration test, не новый runtime scheduler |
| P-R-01 | Stable invocation vs attempt identity | S, сильная находка | Сохранить operation/generation/incarnation distinctions |
| P-R-02 | Immutable endpoint pinning + separate shared-state compatibility | D, сильная находка | Retained recovery path и mixed-version schema cases |
| D-ALL-01 | Больше packages не гарантирует независимый dependency closure | I | Packed minimal consumer и public declaration review |

## 7. Три варианта для действительно открытого будущего вопроса

**Вопрос:** нужна ли первому consumer **долговечная business workflow orchestration вне runtime**? Этот вопрос не блокирует G0–G2, не заменяет PostgreSQL S2 и не требует выбрать новый scheduler. Если реального такого consumer нет, реализуем accepted foundation без новой dependency. Оценки относятся к одному небольшому consumer adapter после готового runtime, а не ко всему продукту.

**Шкалы:** С — сложность (10 = максимальная); Н — ожидаемая надёжность именно заявленного contract; У — уверенность в пригодности. Это инженерное суждение, не измеренный SLA или vendor score. P — handwritten production+integration; T — tests/fixtures. Исключены generated/vendor code, документация, underlying engine deployment/operations и native lane. LOC uncertainty 3–4/10; варианты не суммируются.

| Вариант | Обещание | С / Н / У | P / T |
| --- | --- | --- | --- |
| **A. Consumer использует public runtime API; отдельного durable workflow engine пока нет** | Runtime owns technical durability; consumer хранит лишь необходимый product state и не заявляет произвольный multi-step durable workflow | **3 / 8 / 9** | **200–600 / 600–1 400** |
| B. Temporal adapter на стороне consumer | Multi-step business Workflow; Activities обращаются к runtime. AE/PA/RS, effect identity и native custody остаются у runtime | 7 / 8 / 7 | 900–2 000 / 1 400–3 200 |
| C. Restate adapter на стороне consumer | Durable service/object workflow; runtime operation вызывается через узкий adapter. Deployment/journal semantics принадлежат external engine, AE authority сохраняется | 6 / 8 / 6 | 800–1 800 / 1 300–3 000 |

Н=8 не значит одинаковую availability или масштаб: scope A уже. Все оценки предполагают выполнение собственных negative cases. Зрелость underlying engine не квалифицирует наш wrapper автоматически.

### Критический разбор A

**Сильнейший аргумент за:** минимальная дополнительная сложность, существующий runtime остаётся самостоятельной библиотекой. Ordinary S2 уже имеет своё нужное durable поведение.

**Сильнейший контраргумент:** как только product обещает «выполнить 20 шагов за несколько дней с ручными approval и восстановлением», отсутствие workflow engine провоцирует домашний scheduler в consumer.

**Ответ:** назвать отсутствие этого обещания явно; при появлении multi-step durable use case сравнить B/C с уже существующим consumer mechanism. Не строить самодельный Temporal под видом helpers.

**Условие отказа от A:** product requirement требует долговременных timers, wait/resume, массового rollout workflow code и распределённого retry orchestration, которые consumer реально не покрывает.

### Критический разбор B

**Сильнейший аргумент за:** зрелая модель business workflow/replay/activity, явная версия workflow logic, удобный наружный слой orchestration.

**Сильнейший контраргумент:** две state machines и два retry policies могут независимо восстанавливать одну работу; Activity timeout соблазняет создать новый runtime operation. Дополнительная инфраструктура и version discipline существенны.

**Ответ:** единственная technical authority остаётся AE. Adapter сохраняет caller command identity; по unknown outcome прекращает автоматическую effectful recovery и передаёт его разрешённому owner path. Automatic retries runtime-mutating activity выключены по умолчанию, пока не доказана exact method semantics. Сохраняются лишь разрешённые S2 identity/settlement/terminal observations, ни один readback не даёт dispatch authority. Business retry новая intent только после предписанного closure/authority proof.

**Receiver contract для B/C:** до первого вызова стабильно фиксируется trusted `(tenant, project, commandId)` и fingerprint. Повтор допускается лишь для public submit с доказанной идемпотентностью: duplicate observation, same-key/different-payload conflict, никогда dispatch ownership. Retained dedup/receipt horizon покрывает поддержанные replay/restore paths; после expiry retained proof либо явный отказ, не новый commandId. Если method/profile такого не гарантирует, integration path неподдержан. Отключение retry policy само по себе не устраняет crash replay.

**Kill case:** external workload начался, wrapper ACK потерян, worker restart до journal commit; повтор с той же identity не создаёт второй dispatch; changed payload, expired retention и restore-before-effect также проверяются. Cancelled workflow не заявляет runtime resource release.

### Критический разбор C

**Сильнейший аргумент за:** естественная durable service/object модель, TypeScript API, узкие transports и immutable deployments.

**Сильнейший контраргумент:** keyed serial execution и long waits создают head-of-line blocking/deadlock; external `ctx.run` всё равно имеет effect/commit gap. Object isolation нельзя принять за runtime tenant/security isolation.

**Ответ:** сохранить owner identity, ограниченный backlog и независимый control path; не помещать whole runtime invocation в бесконечный exclusive section. Runtime вызовы с unknown outcome не получают бесконтрольный redispatch. `ctx.run` может повторить closure после external success/journal gap независимо от обычной retry policy; обязательный receiver contract B/C выше проверяется на реальном public submit. Неподдержанная идемпотентность означает отказ integration, не второй journal внутри runtime.

**Kill case:** invocation/approval callback и cancel приходят во время recovery; нет duplicate dispatch, revive после cancel или неограниченного blocked queue. Старый deployment и shared state остаются читаемыми по объявленному horizon.

**Практическая рекомендация:** A сейчас. B/C — дополнительный конкретный consumer slice, не foundational dependency. Когда появится требование такого workflow, спросить владельца с этой таблицей; до этого не загружать его искусственной развилкой.

## 8. Минимальная дельта в основной план

1. В observation/stream verification добавить **off/on observer parity** и **pause/drain ≠ failure**, с reference на исправленный LangGraph #9406.
2. В public-library review сослаться на checkpoint conformance как хороший reusable-product пример; сохранить private S2 kit и отдельный declared implementer scope.
3. В future consumer integration memo явно назвать **одного владельца technical retry/dispatch** при Temporal/Restate wrappers. Это уточнение F17/F03, не новый слой.
4. При long-session/remote consumer delivery включить cancellation-vs-termination и keyed waiting cycle только там, где выбранный integration реально создаёт этот риск.
5. Existing replay/retention/storage invariants уже покрывают остальные lessons; не дублировать их новыми generic managers, journals или event buses.

## 9. Источники

Каждая ссылка первичная. `S`-ссылки фиксируют точный SHA, `D`-ссылки rolling; дата доступа указана выше.

| ID | Источник | Подтверждает |
| --- | --- | --- |
| LG1 | [Checkpoint conformance README, L19, L64–80](https://github.com/langchain-ai/langgraph/blob/858891aaa164ebdacf33b8f5e7f88b38b9132211/libs/checkpoint-conformance/README.md#L19) | Separate suite, required/optional capabilities |
| LG2 | [LangGraph manifest, L5–33](https://github.com/langchain-ai/langgraph/blob/858891aaa164ebdacf33b8f5e7f88b38b9132211/libs/langgraph/pyproject.toml#L5-L33) | Version string и реальные runtime dependencies |
| LG3 | [Checkpoint base, L16, L39–199](https://github.com/langchain-ai/langgraph/blob/858891aaa164ebdacf33b8f5e7f88b38b9132211/libs/checkpoint/langgraph/checkpoint/base/__init__.py#L16) | RunnableConfig coupling; snapshot/base contract |
| LG4 | [Commit #9406 с diff и tests](https://github.com/langchain-ai/langgraph/commit/858891aaa164ebdacf33b8f5e7f88b38b9132211) | Исправленные pause/tool-error и stream/task regressions |
| LG5 | [Backward compatibility](https://docs.langchain.com/oss/python/langgraph/backward-compatibility) | Latest code against persisted threads, node/state compatibility |
| LG6 | [Checkpointers](https://docs.langchain.com/oss/python/langgraph/checkpointers) | Durability modes, pending writes, replay, installable adapters |
| LG7 | [Interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) | Restart from node beginning; external-effect idempotency |
| T1 | [Workflow package manifest](https://github.com/temporalio/sdk-typescript/blob/211c365b8d0e389ffae839b65e46d674d7241c68/packages/workflow/package.json) | Dependencies/public package |
| T2 | [Worker package manifest](https://github.com/temporalio/sdk-typescript/blob/211c365b8d0e389ffae839b65e46d674d7241c68/packages/worker/package.json) | Host-side dependencies/composition |
| T3 | [Workflow definition](https://docs.temporal.io/workflow-definition) | Determinism, I/O boundary, versioning |
| T4 | [Activity definition](https://docs.temporal.io/activity-definition) | External service owns idempotency-key enforcement |
| T5 | [Activity execution](https://docs.temporal.io/activity-execution) | Timeout, heartbeat, cooperative cancellation |
| T6 | [Workflow execution limits](https://docs.temporal.io/workflow-execution/limits) | Bounded event history/incomplete operations |
| R1 | [Restate SDK manifest](https://github.com/restatedev/sdk-typescript/blob/b1080a11984b35419e0e825a0e82bc17c656a22d/packages/libs/restate-sdk/package.json) | Core split, exports/API checks |
| R2 | [Context source, L59–123; L390–406](https://github.com/restatedev/sdk-typescript/blob/b1080a11984b35419e0e825a0e82bc17c656a22d/packages/libs/restate-sdk/src/context.ts#L390-L406) | Stable invocation/attempt distinction; external-effect gap |
| R3 | [Handlers](https://docs.restate.dev/foundations/handlers) | Exclusive/shared handlers |
| R4 | [TypeScript service communication](https://docs.restate.dev/develop/ts/service-communication) | Explicit cyclic exclusive-handler deadlocks |
| R5 | [Versioning](https://docs.restate.dev/services/versioning) | Immutable deployments; shared state compatibility |
| R6 | [HTTP invocation](https://docs.restate.dev/services/invocation/http) | Client-supplied vs automatic idempotency keys; retention |

## 10. Что не проверено

- Не запускались реальные LangGraph/Temporal/Restate workloads, chaos/restart experiments или performance benchmarks.
- Не аудитировались внутренние server algorithms Temporal/Restate; manifests не доказывают полностью ацикличный или идеально независимый runtime graph.
- Не заявляется физическая остановка процесса по cancellation API, бессрочная deduplication, zero-downtime upgrade либо superiority нашего ещё не реализованного runtime.
- Нет оснований добавлять новый engine в current S2. Эти выводы уточняют contracts и будущие qualified integration cases.



## Уточнения после независимой критики

Точный [S2 readback contract](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#transaction-outcomes-and-readback-ownership) разрешает ограниченные owner observations; запрещает mutation replay и dispatch authority из readback. Runtime-owned dispatch guarantee не доказывает exactly-once внутренних tools harness. Cases и dispositions сохранены в [review record](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/agent-runtime-modular-research-review.md).

## Limitations

No competitor runtime, live provider, native/PostgreSQL failure campaign or comparative benchmark was executed. A source commit or manifest does not establish a released or installed artifact. All proposed experiments remain planned; accepted owner contracts and exact deployment qualification control implementation.

## Recovery cursor and persisted journal compatibility — 2026-12-07

These two historical reference-infrastructure failures refine the retained catalog row 49 and D-R-01/P-R-02, not the original comparison scores or a new engine selection. Research base [8b686ebb](https://github.com/agent-teams-ai/engineering-research/tree/8b686ebb831c659d1d4cbbe20697495cafd0e476); owner baseline Orchestrator [a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3), Runtime [f094a6fa](https://github.com/agent-teams-ai/agent-runtime/tree/f094a6fa1632fadc20c0ce421f6977d449968915). No new product gap identifiers, qualification or accepted decisions.

### NATS: a received sequence is not a handled sequence (industry catalog 49; E1/E5/C2)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Evidence.** [nats.go #2107](https://github.com/nats-io/nats.go/issues/2107), 2026-07-22, reports legacy push ordered subscription on client 1.51.0/server 2.14.3 with a blocked callback: 80 of 100 messages dropped, then sequence 101 received without replay. These are reporter results, not server-side data loss. [Discussion](https://github.com/nats-io/nats.go/issues/2107#issuecomment-5262286816) distinguishes short stalls from heartbeat-triggered reset past the lost window; [maintainer response](https://github.com/nats-io/nats.go/issues/2107#issuecomment-5265220357) confirms legacy KV/Object Store paths matter. All four patch files of [merged #2137](https://github.com/nats-io/nats.go/pull/2137/files), head [c907c9e4](https://github.com/nats-io/nats.go/tree/c907c9e43bffc4e8811c0d611d7879b1812ffdad), inspected. Before fix, sequence tracking advanced before pending-limit drop. After fix, [js.go at merge dc92fca7](https://github.com/nats-io/nats.go/blob/dc92fca74760375f8b39af7d876f20db822e115f/js.go#L2163-L2290) separates validation and commit at successful queue handoff; resets wait for buffer room; the separate [heartbeat path at the same merge](https://github.com/nats-io/nats.go/blob/dc92fca74760375f8b39af7d876f20db822e115f/js.go#L2557-L2585) compares against the next expected sequence. The regression preserves the configured initial delivery position even when the first message is dropped. [v1.54.0 release](https://github.com/nats-io/nats.go/releases/tag/v1.54.0) lists #2137, and [tagged processMsg](https://github.com/nats-io/nats.go/blob/v1.54.0/nats.go#L3920-L4000) checks pending limits before ordered delivery. Inspected regression tests in [test/js_test.go](https://github.com/nats-io/nats.go/blob/c907c9e43bffc4e8811c0d611d7879b1812ffdad/test/js_test.go): three delivery modes, subsequent publish and heartbeat paths, deferred reset while full, unbuffered reader and start-position preservation. No tests executed by this research.

**Diagnosis challenge.** The fixed cursor denotes handoff into client delivery, not successful application mutation or durable acknowledgement. The issue explicitly excludes the newer pull-based jetstream ordered consumer; that exclusion is reporter evidence, not an independent audit of every client. No basis to say the selected Agent Teams TypeScript adapter has this Go-client bug, or that every broker stream has contiguous business sequences. Filtered routes need their own cursor semantics. Retention expiry can make replay impossible even with correct cursors.

**Necessity challenge and disposition — already covered/prove.** The accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#delivery-semantics) requires durable handling before acknowledgement, consumer inbox atomicity, declared ordering/gap semantics and authoritative feed reconciliation; it retains profile-owned broker lifecycle. Keep the selected JetStream family; qualify the concrete client/consumer mode and authoritative cursor/owner transaction (U/N/C **9/9/3**: direct invariant fit, strong conditional guarantee with retained history, small owner-local fixture rather than new infrastructure). Simpler alternative for non-durable observation only: treat notification as invalidation and re-read authoritative state/snapshot after overflow (8/8/2: simpler and convergent for a latest-state view, but not a substitute for required durable event handling). Do not extend buffer without bound, treat socket receive as business ACK, or create another cursor service. P0 before promising lossless durable handling; P1 before freezing persisted cursor and ordered-feed contracts. Late change may require projection rebuild, cursor migration or recovery from retained owner facts.

**Smallest rejecting case:** select the actual TS client, consumer mode, retention and owner feed; stop a bounded reader, publish more than its capacity, let heartbeat and additional events arrive in separate variants, resume. No durable handling cursor may cross unapplied relevant events; prove all required owner effects once via stable IDs, or explicit gap/expired cursor and authorized rebuild/hold, with bounded reset/backoff and progress for a separately eligible reader within the declared resource profile. A notification-only profile may instead converge to the latest authoritative snapshot and must not promise complete history. Preconditions: declared ordering scope, retained history, receiver transaction, actual adapter and overflow/reconnect observation. Product test/LOC effort not estimated until adapter and fixture selected; not a new architecture choice.

### Restate: repairing the writer does not repair historical journals (D-R-01/P-R-02; E1/E2/E5)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Evidence.** [Server #4396](https://github.com/restatedev/restate/issues/4396) identifies conflated state-value/state-keys command encoding. [SDK issue #61](https://github.com/restatedev/sdk-shared-core/issues/61) reports lazy-state keys replay mismatch in TypeScript/Python, not Java. Inspected all three changed files of [merged server #4397](https://github.com/restatedev/restate/pull/4397/files), [4f6b30f0](https://github.com/restatedev/restate/commit/4f6b30f0a68a981e51a00095aad3b43a78afe5ec): [protobuf conversion](https://github.com/restatedev/restate/blob/4f6b30f0a68a981e51a00095aad3b43a78afe5ec/crates/storage-api/src/protobuf_types.rs#L3019-L3038) corrects the journal discriminator and worker test reads back the typed entry. Official [v1.6.2 release notes](https://github.com/restatedev/restate/blob/v1.6.2/release-notes/v1.6.2.md#fix-incorrect-encoding-of-getlazystatekeys-journal-entries) distinguish new invocations from already corrupted historical entries that server upgrade alone cannot fix. [SDK #60 at a2e7d4a0](https://github.com/restatedev/sdk-shared-core/tree/a2e7d4a0aaa1b4491604c31a1d6d327eb50a92ee) proposes tolerating the legacy journal command by constructing an expected empty-key command and completion ID for the header-match helper, which receives the existing ignore_payload_equality flag; inspected both patches including the legacy command plus state-keys completion replay test. This does not establish unconditional payload equality or safe repair of every malformed historical entry. PR is closed unmerged; the first released SDK containing any equivalent reader repair is unknown. No reproduction executed.

**Diagnosis challenge.** This is a particular historical serialization bug, not evidence that every upgrade corrupts history or that Temporal has this defect. Eager state and ordinary get are outside reported scope. A tolerant reader can recover an unambiguously identified legacy command; broad mismatch suppression could accept a genuinely different intent. Kill/reinvoke is suggested upstream but does not imply safe repetition of any preceding external effect.

**Necessity challenge and disposition — already covered/prove for selected Temporal; defer Restate-specific repair.** Accepted [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) selects Temporal, separates engine history from owner receipts, requires versioned profiles and upgrade/restore evidence; keep it. [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) actual patch has a test-only second Host asking a real claim store and checking boot-bound proof refusal. That protects a distinct ownership seam; it explicitly does not exercise unknown egress or M08 and cannot prove old-history migration. Option A: retain owned receipts and qualify supported old-history replay/readback, plus explicit incompatible-history hold (U/N/C **9/9/3**: fits accepted boundaries, strong conditional fail-closed behavior, targeted retained-artifact fixture). Option B: for an unsupported historical format, retain the original history and refuse automatic resume/activation until an owner-approved compatible reader/repair or safe restore is available (8/8/2: narrow safe mode, reduced availability). No new generic journal translator, Restate dependency, dual scheduler or unconditional restart. If a future specific format requires repair, the engine/storage owner must prove unique interpretation, preservation and idempotent repair before adoption; size unknown until the exact format is known. P0 before a supported recovery promise, P1 before durable schema/version freeze. Late cost: retained old reader/artifacts, historical migration and reconciliation of already-issued effects.

**Smallest rejecting case:** take a retained pre-upgrade engine history for the supported adapter with a committed synthetic external-operation receipt, suspend the workflow, upgrade reader/writer, and resume the exact old history; new-history success alone is insufficient. A supported old history reaches the same owner result without a second effect. A deliberately incompatible or ambiguous old history is retained and explicitly held/rejected, not silently normalized or reissued as a new intent; a genuinely new authorized operation remains distinct. Preconditions: exact supported versions, historical fixture, owner receipt and current recovery authority. This is a test proposal, not an asserted defect or proof of selected Temporal behavior. No independent approval.

## LangGraph graph admission and task acknowledgement — 2026-12-07

Existing industry catalog row 28 and the study's LangGraph replay/compatibility discussion; no new product gap IDs or selection of LangGraph.

### Unknown dynamic target is not successful execution (catalog 28; E4/E5/M5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open adapter/profile question; P1 before dynamic graph support, P0 if a required branch can silently vanish. Late exposure: durable target identity, persisted topology compatibility and parent result contract.

**Evidence.** [LangGraph #9967](https://github.com/langchain-ai/langgraph/issues/9967), Dec 1, LangGraph Python package 1.2.24 / langchain-core 1.8.5 / Linux Python 3.12.3, reports three cases (conditional Send, mixed valid/invalid targets, Command with state update); graph returns without executing the absent target. Static invalid edge is a reported rejection control. [Current Python source c56ad515 L975–982](https://github.com/langchain-ai/langgraph/blob/c56ad515dfc1d8ebf228aad243cb7c150ada7330/libs/langgraph/langgraph/pregel/_algo.py#L975-L982) confirms warning and return when packet.node is absent from processes. [Discussion](https://github.com/langchain-ai/langgraph/issues/9967#issuecomment-7402716057) proposes rejecting instead; no linked patch, upstream regression execution, maintainer decision or released repair established. JS write-time validation is reporter evidence only here. No independent reproduction.

**Critique 1:** explicit optional skip is legitimate; a warning is not an explicit business disposition for required work. Rejecting at dispatch can be too late for already committed sibling effects, and rejecting all historical missing targets might prevent recovery after a topology change. No evidence that Agent Teams uses Python Send. **Critique 2 / owner:** [open OD-005 L108–120](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L108-L120) leaves graph use case, identity and checkpoint scope open; [open OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retains feature-owned dispatch and current authority. A: if selected, validate a required dynamic target against its actual supported topology before admission; retain explicit rejection/unresolved outcome for an incompatible restored target, not successful parent completion (U8/N8/C3: conditional fit, owner-local validation, recovery unqualified). B: use only existing typed feature processes and no dynamic graph routing in first profile (U9/N9/C2: avoids new persisted topology semantics, less flexibility). Smallest falsifier: required valid target V plus unknown target U; no silent successful parent completion, no duplicate V on correction/restart; explicit optional skip remains valid, revoked and incompatible historical targets cannot dispatch. No global graph registry, public protocol field or product gate; sizing unknown absent selected profile.

### Task future completion is not a durable result receipt (catalog 28; E1/E2)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for owner-local receipt and ambiguous effect; open only for a selected graph adapter's exact acknowledgement boundary. P0 before promising restart-safe acknowledged completion. Late exposure: stable operation identity, result persistence and external contract semantics.

**Evidence.** [LangGraph #9964](https://github.com/langchain-ai/langgraph/issues/9964) (Dec 1, LangGraph Python package 1.2.24, SQLite checkpointer 3.1.3) reports a synthetic fsynced local ledger effect repeating after process death immediately after task.result() in sync mode. [Separate participant](https://github.com/langchain-ai/langgraph/issues/9964#issuecomment-7304972936) reports 10/10 duplicate trials and async initial-checkpoint failure; these are contributor results, not our execution or probabilities. [Current main c56ad515 loop L539–577](https://github.com/langchain-ai/langgraph/blob/c56ad515dfc1d8ebf228aad243cb7c150ada7330/libs/langgraph/langgraph/pregel/_loop.py#L539-L577) submits saver writes and tracks selected delta/error-handler futures, not a general per-task sync receipt; [runner L799–801](https://github.com/langchain-ai/langgraph/blob/c56ad515dfc1d8ebf228aad243cb7c150ada7330/libs/langgraph/langgraph/pregel/_runner.py#L799-L801) chains the caller's future to task completion after the commit callback, not necessarily storage completion. [#9965](https://github.com/langchain-ai/langgraph/pull/9965) at [421ca935](https://github.com/langchain-ai/langgraph/commit/421ca93564ff55f4d8216abf56012a192af8a1d9) closed unmerged by [assignment bot](https://github.com/langchain-ai/langgraph/pull/9965#issuecomment-7304939381), not technical rejection. Inspected material hunks in all five files (two oversized patches unavailable; read exact head sources _loop.py and main.py): tracks per-task sync write futures, initial checkpoint waits, chains result to persistence completion, copies future state. Tests inspect write gating, error propagation, executor/semaphore saturation, async non-blocking control and SQLite visibility. These do not establish arbitrary backend crash/power-loss semantics. No fixed release established; no independent reproduction.

**Critique 1:** step-boundary durability may be the intended contract; maintainer confirmation of per-task semantics is missing. The proposed repair targets the post-result window; even if successful, it does not close the earlier effect-before-receipt window. Blocking a worker on its own saturated pool can deadlock; candidate callback design and saturation tests are valuable but not all configurations. **Critique 2 / owner:** [OD-005 L54–74](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L74) requires stable application command IDs and durable receipts; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) preserves unknown effects and recovery binding. A: unchanged feature-owned receipts; qualify exact adapter result publication after durable owner commit, retaining effect-specific idempotency/reconciliation (U9/N9/C3: direct fit, conditional on real store and capability). B: expose only existing confirmed owner results, treat graph intermediate results as provisional; no graph-specific durability promise until tested (U9/N8/C2: simpler, narrower contract). Smallest falsifier: synthetic action records one effect, delay result persistence, crash immediately after advertised durable acknowledgement; after restart retain exact result and no repeat. Negative controls: crash before receipt, storage failure, saturation and async/provisional observation; unresolved external outcome must not trigger blind retry. Existing [Runtime #273 at b0f235b](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) is a claim-binding test, not proof of this cut. No new ledger, scheduler or qualification claim. Product LOC/time unknown until selected adapter and fixture.

## NATS service-import reply continuity under claims refresh — 2026-12-07 (catalog 49; D-R-01, E2/S1/E5)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Potential P0 for an effectful cross-account request profile; P1 for read-only replies. [NATS server #8995, Dec 5](https://github.com/nats-io/nats-server/issues/8995) reports Linux arm64 single-server operator/full resolver with service import and JetStream file storage, v2.14.9/v2.15.3, nats.go 1.55.0: exporter tag-only refresh loses reply after the request is stored (20 missing replies among 14,413 requests, all stored, one reported v2.14.9 run; not an independently measured rate). No loss in the reported unchanged/unrelated-account controls. At [main e3ade0a](https://github.com/nats-io/nats-server/blob/e3ade0ac2d3652953036f86d24ae422a91aa0d7c/server/accounts.go#L3525-L3595) the claims refresh replaces the entire export map, dropping response mappings; [reply lookup](https://github.com/nats-io/nats-server/blob/e3ade0ac2d3652953036f86d24ae422a91aa0d7c/server/accounts.go#L2490-L2507) and [insertion](https://github.com/nats-io/nats-server/blob/e3ade0ac2d3652953036f86d24ae422a91aa0d7c/server/accounts.go#L2705-L2735) use that map (S). [Open #8996 at 38d30424](https://github.com/nats-io/nats-server/tree/38d30424b29b8762b63221827c8789594f596cb1) retains mappings, revalidates against new export authorization/type, preserves elapsed timeout, retires replaced timers and removes stale reverse mappings. All four changed paths and production patches inspected, relevant test assertions inspected (T), including preserved singleton response, private activation revocation, removal, late insertion and repeated refresh expiry in [jwt_test.go](https://github.com/nats-io/nats-server/blob/38d30424b29b8762b63221827c8789594f596cb1/server/jwt_test.go). [Automated review of prior head](https://github.com/nats-io/nats-server/pull/8996#discussion_r4815010826) identified renewed timeout; current patch subtracts elapsed time during reconciliation. [Author response](https://github.com/nats-io/nats-server/pull/8996#issuecomment-7451961502) addresses this and late response insertion. No independently executed tests or released repair.

**Diagnosis challenge.** Preserving every reply blindly is unsafe: a removed or revoked route may legitimately refuse delivery, while the admitted operation may already have committed. The candidate retains maps while claims rebuild and reconciles afterward; tests of refresh-then-response do not prove instantaneous revocation during the rebuild or all concurrent multi-account interleavings. The reported stored JetStream message is not a committed application effect receipt. Distinguish timeout, authorization, delivery and owner result; do not infer cross-tenant leak or transport-independent defect from this report.

**Necessity challenge — already covered/prove at the owner boundary; defer the special service-import profile absent demand.** Accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#delivery-semantics) defines durable handling and explicitly distinguishes [ephemeral reply inboxes from durable destinations](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L267-L277); open [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) separates authority from transport and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) distinguishes unknown effect from refusal and requires target evidence. Existing owner command/receipt plus current-authority reconciliation U9/N9/C3 (conditional on supported receipt, narrow fixture); simpler initial no cross-account service-import path, use already selected transport and keep unknown on lost ACK U9/N8/C2 (reduces exposure, not a general ACK-loss fix). Do not add a second authority, service routing layer or unbounded retries. Broker message dedupe is bounded and not application effect dedupe. [Orchestrator #159 at 2935ddeaf](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) actual three-file patch uses a killed TEST publisher after commit and independent store readback, with disable/remove tombstone recovery; it does not exercise NATS or disclosure authorization. Late cost: persisted command correlation, result visibility and migration of ambiguous in-flight effects across authority generations. Smallest falsifier if selected: admit a scoped synthetic write, commit its ledger, lose the reply during benign transport claims refresh; reconcile same intent via authorized owner readback without new execution. Repeat with authority revoked before reply delivery: enforce the selected disclosure policy and never turn missing reply into proof of no effect; an unrelated authorized request still progresses. Prerequisites: selected routing/profile, supported exact broker version, target ledger and product authority semantics. No LOC estimate or implementation authorization.

Deferred discovery: [NATS #8994](https://github.com/nats-io/nats-server/issues/8994) (Dec 4, Windows 11 IoT, v2.14.7) reports corrupt file-backed consumer state after power loss, with no supplied reproducible sequence or linked fix; do not duplicate existing unmerged [#45](https://github.com/agent-teams-ai/engineering-research/tree/2938e6ea4a80a06340d4eef5e566bda8a5f16845) ACK-state research or infer the same cause. Needs a disposable file-store recovery witness with supported storage/profile before scoring.

## NATS claim convergence and queue retirement — 2026-12-13 UTC (catalog 49)

Scope: reference infrastructure, not a product comparison. Research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/commit/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7); the registered study has the same main blob as this draft's base. Earlier service-import reply work remains distinct. Product baseline [Orchestrator main 22ec0652](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/22ec065283bdf9cfdf080737de143792eab8f5b3). Upstream main at review [1d46c491](https://github.com/nats-io/nats-server/commit/1d46c4915de5fbed38993454baa9f0d9e9cca09d). Source and scoped test inspection only; no independent execution, release certification, or independent review.

### Signed authority and a newer label do not establish applied policy (catalog 49; S1/S5/E3)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove at the authority owner; broker-specific claims update profile conditional. P0 before promising current sensitive authorization; P1 before public authority revision/restore semantics freeze. Late exposure: durable revision/projection ordering, restoration and owner transfer contracts.

**Evidence and diagnosis challenge.** [NATS #9029](https://github.com/nats-io/nats-server/issues/9029) reports a lost user revocation when an older claims update pauses during import lookup and completes after a newer update, including reload and concurrent-update variants on 2.16.0-dev and earlier main 398dbe2; not checked on 2.15.x. No issue comments returned. Prior merged [#9016](https://github.com/nats-io/nats-server/pull/9016/files), head [cd876beb](https://github.com/nats-io/nats-server/commit/cd876bebd3dfc5b416d53a9024547cb5c1647578), [merged store implementation](https://github.com/nats-io/nats-server/blob/5913cf4f514a141f7289318a055d91c59b0a6743/server/dirstore.go#L721-L839) rejects strictly older trusted claims at the full/cache resolver store, preserves sync's existing tie rule, and accepts equal issue times on explicit update. Inspected two of four patches including [JWT regression](https://github.com/nats-io/nats-server/blob/cd876bebd3dfc5b416d53a9024547cb5c1647578/server/jwt_test.go): newer key removal, stale update refusal, disk and live key readback, repeated same JWT. [Merged #9031](https://github.com/nats-io/nats-server/pull/9031/files), head [e9da75b1](https://github.com/nats-io/nats-server/commit/e9da75b15671b27c98eed216f922734d903a5fa9), extends freshness to live claims and uses a generation with pending cleanup obligations to prevent overtaken completion. Inspected selected hunks of accounts.go and jwt_test.go (two of five changed files), confirmed [main accounts.go L3793–3844](https://github.com/nats-io/nats-server/blob/1d46c4915de5fbed38993454baa9f0d9e9cca09d/server/accounts.go#L3793-L3844) and [L4083–4219](https://github.com/nats-io/nats-server/blob/1d46c4915de5fbed38993454baa9f0d9e9cca09d/server/accounts.go#L4083-L4219). Test patches assert URL/MEM stale refusal, stale preload reload, expired-newer refusal, untrusted stored claim replacement, and overlapping updates including revoked user and service-import state. Upstream discussion includes maintainer review and [automated earlier-head test-style feedback](https://github.com/nats-io/nats-server/pull/9031#discussion_r4900067080), not independent verification by this research. No first released repair verified.

A signature alone does not establish freshness; a label alone does not establish that all policy facets converged. Counterevidence: equal IssuedAt is intentionally accepted by this broker, and untrusted stored JWTs may be replaced; do not infer universal total ordering from timestamps or conflate legitimate operator recovery with rollback. No reported cross-tenant leak or demonstrated Agent Teams defect; loss of revocation is reporter/test evidence in the scoped upstream paths, not a measured production incident. The candidate's local generation does not establish distributed linearizability.

**Necessity challenge.** [OD-012 L206–246](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L206-L246) already separates source/projection revision, current generation, freshness, single owner and transfer; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retains receiver enforcement. Actual [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/blob/b0f235b20de215a236a09c5fad1c156c5be9314d/packages/contexts/agent-execution/tests/features/contained-agent-turn/postgres-http-egress-evidence.test.ts) selected patch asserts second boot cannot bind the first dispatch claim and durable claim remains unchanged; this paused test-only PR is not policy-projection or real egress qualification. A: reuse owner revision and existing authoritative checks, prove that asynchronous projection completion cannot make stale grants effective or mislabel them current (U9/N9/C2: direct fit, reliability conditional on actual owner/receiver, targeted conformance). B: narrow initial sensitive profile to authoritative decision without locally cached allow when freshness cannot be established (U9/N8/C1: simpler safe refusal, lower availability). No new global clock, grant ledger, protocol field or broker-owned product authority. Implementation sizing unknown until selected provider and actual uncovered seam; no new production component proposed.

**Smallest falsifier:** disposable selected owner/projection: hold old grant update before apply, revoke in newer revision, apply newer, release old; verify effective permission and exposed revision agree, sensitive action is refused, and repeated same intent retains its correct receipt. Include stale restore and equal-version conflicting-content cases under the owner's actual version semantics, authorized re-grant with new revision as control, and an unaffected principal. If source freshness cannot be proved, sensitive decision remains indeterminate/denied, not old allow. Only where broker operator/account claims are used, separately exercise exact supported reload/resolver version; no requirement to add those profiles.

### Queue membership retirement must not withdraw a survivor's route (catalog 49; E4/C4/E2)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove for selected durable handling; defer optional Core queue/import topology absent demand. P1 before role routing and graceful retirement contracts freeze; P0 only if the affected profile promises lossless accepted work. Late exposure: transport topology, readiness/drain ownership and published acceptance semantics.

**Evidence and diagnosis challenge.** [#9006](https://github.com/nats-io/nats-server/issues/9006) reports v2.15.3 (3-pod production cluster and leaf links) and local reproducer with nats.go 1.55.0: overlapping unsubscribe/connection close removes two interest counts, surviving local subscriber still works while remote peers see no responders. [Reported base client.go](https://github.com/nats-io/nats-server/blob/e3ade0ac2d3652953036f86d24ae422a91aa0d7c/server/client.go#L3559-L3669) and [cleanup](https://github.com/nats-io/nats-server/blob/e3ade0ac2d3652953036f86d24ae422a91aa0d7c/server/client.go#L6630-L6679) inspected. Open [#9008](https://github.com/nats-io/nats-server/pull/9008/files), head [c54024c5](https://github.com/nats-io/nats-server/commit/c54024c5baeb8552f457375789746eccb18ca4d3), two of four patch files inspected: [client.go](https://github.com/nats-io/nats-server/blob/c54024c5baeb8552f457375789746eccb18ca4d3/server/client.go) claims actual unsubscribe under lock and gates remote decrement on that result; [routes_test.go](https://github.com/nats-io/nats-server/blob/c54024c5baeb8552f457375789746eccb18ca4d3/server/routes_test.go) covers unsubscribe, drain, auto-unsubscribe with a remaining subscriber, tests routed and leaf responses and exact remaining route count. It does not count every concurrent request's durable handling; [exact-head automated review](https://github.com/nats-io/nats-server/pull/9008#discussion_r4885559048) flags a possible closed-internal-client cleanup regression. Not independently confirmed; open PR not selected repair.

Related but distinct delivery path: [#9000](https://github.com/nats-io/nats-server/issues/9000) reports Core NATS with stream import (no JetStream), v2.14.9/v2.15.3, one server/two accounts: a previously matched shadow can outlive subscription removal and send to a departing client. Both files of open [#9017](https://github.com/nats-io/nats-server/pull/9017/files), head [893d4578](https://github.com/nats-io/nats-server/commit/893d4578ead04822a95bc6690353da8c78fc2ebf), inspected: [client.go](https://github.com/nats-io/nats-server/blob/893d4578ead04822a95bc6690353da8c78fc2ebf/server/client.go) closes copies under the same lock; [accounts_test.go](https://github.com/nats-io/nats-server/blob/893d4578ead04822a95bc6690353da8c78fc2ebf/server/accounts_test.go) asserts removed shadow's closed flag, not end-to-end delivery to survivor. Author reports short comparative reproduction; not our test. Permission-update shadow removal explicitly outside patch. Both issue discussions returned no comments. No released matching repair verified. These two cases share a retirement invariant but differ in mechanism (remote count versus stale local match). Neither establishes a JetStream durable-consumer bug; ordinary Core messages are not a durable accepted-work ledger.

**Necessity challenge.** Accepted [Eventing and Reliability L450–470](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L450-L470) selects durable pull consumers; [L510–540](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L510-L540) preserves authoritative recovery and limits Core NATS to disposable uses; [drain L600–635](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L600-L635) retains bounded lifecycle. A: keep selected durable command/consumer + application receipt, qualify actual selected topology during one replica's retirement (U9/N9/C2: accepted boundary, conditional on retained durable intent, narrow failure fixture). B: no Core queue/import RPC for accepted work in the initial profile; disposable notification loss triggers authorized resync; no extra service routing (U9/N8/C1: fewer paths, does not promise delivery of every transient notification). Do not add broker-independent membership registry or blanket exactly-once transport promise. [Orchestrator #171 runtime-boundary patch at c3fb4e2d](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c3fb4e2d33170a6f1724534e687077a8e04f9af6/docs/architecture/runtime-boundary.md) clarifies freshness/actual technical evidence, not a broker lifecycle test. LOC/days unknown pending real deployed topology and fixture.

**Smallest falsifier:** on selected supported topology with two eligible consumers, retire A with overlapping drain/disconnect while B remains; submit a finite set of stable durable intents before/during/after. From a separate eligible caller, prove accepted intents remain recoverable, B continues within declared bounds, terminal owner receipts do not duplicate effects; explicitly unavailable requests do not masquerade as rejection of an already accepted effect. If optional Core import/leaf routing is later selected, test survivor reachability and no stale delivery after retirement; do not impose Core losslessness on disposable wakeups. Preconditions: selected exact server/client versions, durable inbox/receipt and bounded retirement policy. Two author critique passes; no independent execution or approval.

