# Iranian Intermezzo MVP Restart Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **文档校正说明：** 这份计划已经完成执行。下面的任务块保留了原始实现拆解，便于复盘实现顺序；涉及目录迁移、文件创建和测试验证的条目，应优先按当前仓库现状理解，而不是当作尚未发生的未来动作。

**Goal:** 在保留既有 `spec` 和最小工程基线的前提下，重建文档结构、完成 `Struggle-first` 核心引擎，并逐步扩展到可玩的 Iranian Intermezzo MVP。

**Architecture:** 继续采用 React + TypeScript + Vite + Zustand 的前端单机架构，但执行顺序改为“文档结构整理 -> 核心状态与规则 -> 行动与事件 -> 回合调度 -> 最小 UI”。核心规则全部保持纯函数化，UI 只负责读取状态与触发动作。每个阶段结束前都要先通过对应测试与代码审查，再继续向上层推进。

**Tech Stack:** React, TypeScript, Vite, Zustand, Vitest, Testing Library, localStorage

---

## 当前基线

以下内容已经在仓库中存在，不应在执行时重复实现：

- 前端工程基线：`package.json`、Vite、Vitest、React 入口与基础样式
- 最小布局组件：`src/features/game/ui/layout/GameLayout.tsx`
- 初始斗争类型：`src/features/struggle/types.ts`
- 初始状态工厂：`src/features/struggle/engine/createInitialState.ts`
- 波斯场景静态数据：`src/features/iranian-intermezzo/data/{phases,endings,factions,regions,index}.ts`
- 已存在测试：
  - `src/features/game/ui/layout/GameLayout.test.tsx`
  - `src/features/struggle/engine/metrics.test.ts`

## 文件结构映射

### 文档结构

- Current: `docs/superpowers/journal/`
- Current: `docs/superpowers/archive/`
- Current main journal: `docs/superpowers/journal/global-dev-journal.md`
- Archived historical files:
  - `docs/superpowers/archive/global-dev-journal.corrupt-backup-2026-03-24.md`
  - `docs/superpowers/archive/global-dev-journal.failed-rebuild-2026-03-24.md`
  - `docs/superpowers/archive/global-dev-journal.workflow-restart-archive-2026-03-24.md`
  - `docs/superpowers/archive/session-handoff-2026-03-24.md`
- Current plan file: `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`

职责说明：
- `journal/` 保留唯一主日志入口 `global-dev-journal.md`
- `archive/` 保存损坏、抢救版、旧交接和分支变动后的归档文件
- `specs/` 和 `plans/` 继续只放设计与计划，不混入流程抢救文件

### 核心规则与引擎

- Modify: `src/features/struggle/types.ts`
- Modify: `src/features/struggle/engine/createInitialState.ts`
- Create: `src/features/struggle/engine/metrics.ts`
- Create: `src/features/struggle/engine/phases.ts`
- Create: `src/features/struggle/engine/endings.ts`
- Create: `src/features/struggle/engine/log.ts`
- Create: `src/features/struggle/engine/index.ts`
- Test: `src/features/struggle/engine/metrics.test.ts`
- Create: `src/features/struggle/engine/phases.test.ts`
- Create: `src/features/struggle/engine/endings.test.ts`

职责说明：
- `types.ts` 负责定义稳定的跨模块接口，避免 UI 和规则直接耦合
- `metrics.ts`、`phases.ts`、`endings.ts` 负责斗争核心状态机
- `log.ts` 负责产出玩家可读的斗争变化记录

### 场景数据

- Modify: `src/features/iranian-intermezzo/data/phases.ts`
- Modify: `src/features/iranian-intermezzo/data/endings.ts`
- Modify: `src/features/iranian-intermezzo/data/factions.ts`
- Modify: `src/features/iranian-intermezzo/data/regions.ts`
- Create: `src/features/iranian-intermezzo/data/actions.ts`
- Create: `src/features/iranian-intermezzo/data/events.ts`
- Modify: `src/features/iranian-intermezzo/data/index.ts`

职责说明：
- 场景数据只描述 Iranian Intermezzo 内容，不承载规则实现
- 未来如果扩展其他区域，只新增平级场景目录，不修改引擎核心

### 游戏层

- Create: `src/features/game/types.ts`
- Create: `src/features/game/actions/checkActionAvailability.ts`
- Create: `src/features/game/actions/applyAction.ts`
- Create: `src/features/game/actions/applyAction.test.ts`
- Create: `src/features/game/events/pickEvent.ts`
- Create: `src/features/game/events/applyEventOption.ts`
- Create: `src/features/game/events/pickEvent.test.ts`
- Create: `src/features/game/ai.ts`
- Create: `src/features/game/turns/advanceTurn.ts`
- Create: `src/features/game/turns/advanceTurn.test.ts`
- Create: `src/features/game/stores/gameStore.ts`
- Create: `src/features/game/storage/saveGame.ts`
- Create: `src/features/game/storage/loadGame.ts`

职责说明：
- `game` 层只做时序调度、动作选择和状态存取，不重写斗争规则
- `advanceTurn.ts` 是唯一月推进入口，保证时序统一可测

### UI

- Modify: `src/App.tsx`
- Modify: `src/features/game/ui/layout/GameLayout.tsx`
- Modify: `src/features/game/ui/layout/GameLayout.test.tsx`
- Create: `src/features/game/ui/components/StruggleBar.tsx`
- Create: `src/features/game/ui/components/RegionMap.tsx`
- Create: `src/features/game/ui/components/FactionPanel.tsx`
- Create: `src/features/game/ui/components/ActionPanel.tsx`
- Create: `src/features/game/ui/components/EventPanel.tsx`
- Create: `src/features/game/ui/components/LogPanel.tsx`

职责说明：
- 所有 UI 组件只读取 `store` 或接收状态 props，不直接写核心规则
- 首版地图保持抽象节点，不做写实地图或复杂缩放系统

## 执行规则

- 当前目录还不是 git 仓库，所以每个任务中的提交步骤都以“若 git 已初始化则执行；否则记录为 deferred”为准。
- 由于当前环境中 `Vitest` 可能触发 `spawn EPERM`，测试命令默认按已批准的提权前缀执行。
- 每个任务结束后，先做规格符合性检查，再做代码质量检查，再进入下一个任务。

### Task 1: 整理文档目录并建立新的主日志位置

**Files:**
- Create: `docs/superpowers/journal/`
- Create: `docs/superpowers/archive/`
- Move historical journal and handoff files into their current locations under `journal/` and `archive/`

**现状备注：**
- 该任务已经完成。
- 当前主日志路径是 `docs/superpowers/journal/global-dev-journal.md`。
- 下列步骤保留为原始执行记录，用于说明目录迁移是如何完成的。

- [ ] **Step 1: 写目录结构验证清单**

```md
- docs/superpowers/journal/global-dev-journal.md 存在
- docs/superpowers/archive/ 下包含旧 journal 与旧 handoff
- docs/superpowers/specs/ 和 docs/superpowers/plans/ 不受影响
```

- [ ] **Step 2: 运行现状检查并确认清单当前不满足**

Run: `Get-ChildItem docs/superpowers -Recurse | Select-Object FullName`
Expected: FAIL 当前目标清单，因为 `journal/` 与 `archive/` 目录尚未建立。

- [ ] **Step 3: 迁移日志与归档文件到新目录结构**

关键实现：
- 创建 `journal/` 与 `archive/`
- 将当前主日志移动到 `docs/superpowers/journal/global-dev-journal.md`
- 将旧损坏文件、失败重建版和旧 handoff 移到 `archive/`

- [ ] **Step 4: 重新运行目录检查并确认通过**

Run: `Get-ChildItem docs/superpowers -Recurse | Select-Object FullName`
Expected: PASS，能看到 `journal/global-dev-journal.md` 与 `archive/` 内的历史文件。

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add docs/superpowers
if git repo is available: git commit -m "docs: reorganize superpowers journal and archive"
```

### Task 2: 收紧斗争运行态类型与初始状态边界

**Files:**
- Modify: `src/features/struggle/types.ts`
- Modify: `src/features/struggle/engine/createInitialState.ts`
- Modify: `src/features/struggle/engine/metrics.test.ts`
- Create: `src/features/struggle/engine/createInitialState.test.ts`
- Modify: `src/features/iranian-intermezzo/data/index.ts`

- [ ] **Step 1: 写失败测试，验证初始运行态包含日期、日志与空事件槽**

```ts
import { createInitialState } from './createInitialState'
import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'

test('creates an initial runtime state with date, log, and no active event', () => {
  const state = createInitialState(iranianIntermezzoScenario)

  expect(state.date).toEqual({ year: 865, month: 1 })
  expect(state.log).toEqual([])
  expect(state.activeEvent).toBeNull()
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/struggle/engine/createInitialState.test.ts`
Expected: FAIL，提示缺少运行态字段或测试文件尚未建立。

- [ ] **Step 3: 最小化扩展运行态类型与初始化逻辑**

关键实现：
- 给 `StruggleState` 增加 `date`、`log`、`activeEvent` 等运行态字段
- 让场景定义提供初始年月
- 保持 `createInitialState` 纯函数，不引入 store 依赖

- [ ] **Step 4: 运行相关测试并确认通过**

Run: `npm.cmd run test -- src/features/struggle/engine/createInitialState.test.ts src/features/struggle/engine/metrics.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/struggle/types.ts src/features/struggle/engine/createInitialState.ts src/features/struggle/engine/createInitialState.test.ts src/features/iranian-intermezzo/data/index.ts
if git repo is available: git commit -m "feat: tighten struggle runtime state"
```

### Task 3: 实现指标裁剪、日志输入与阶段切换规则

**Files:**
- Create: `src/features/struggle/engine/metrics.ts`
- Create: `src/features/struggle/engine/phases.ts`
- Create: `src/features/struggle/engine/log.ts`
- Modify: `src/features/struggle/engine/metrics.test.ts`
- Create: `src/features/struggle/engine/phases.test.ts`

- [ ] **Step 1: 写失败测试，覆盖指标裁剪与阶段推进**

```ts
import { applyMetricChanges } from './metrics'
import { resolveNextPhase } from './phases'

test('clamps struggle metrics between 0 and 100', () => {
  expect(
    applyMetricChanges(
      { caliphalAuthority: 95, localDynastyPower: 10, religiousFragmentation: 10, persianResurgence: 10 },
      { caliphalAuthority: 20 },
    ).caliphalAuthority,
  ).toBe(100)
})

test('moves from turmoil to contestation when thresholds are met', () => {
  expect(
    resolveNextPhase('turmoil', {
      caliphalAuthority: 45,
      localDynastyPower: 55,
      religiousFragmentation: 50,
      persianResurgence: 45,
    }),
  ).toBe('contestation')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts`
Expected: FAIL，提示缺少模块或规则实现。

- [ ] **Step 3: 实现最小规则引擎**

关键实现：
- `applyMetricChanges` 统一处理增减、裁剪和变更摘要
- `resolveNextPhase` 只依赖当前阶段与四条指标
- `log.ts` 输出玩家可读的阶段变化说明

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/struggle/engine/metrics.ts src/features/struggle/engine/phases.ts src/features/struggle/engine/log.ts src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts
if git repo is available: git commit -m "feat: add struggle metrics and phase rules"
```

### Task 4: 实现结局开放与结局判定

**Files:**
- Create: `src/features/struggle/engine/endings.ts`
- Create: `src/features/struggle/engine/endings.test.ts`
- Modify: `src/features/iranian-intermezzo/data/endings.ts`

- [ ] **Step 1: 写失败测试，覆盖结局开放与结局达成**

```ts
import { getAvailableEndings, resolveEnding } from './endings'

test('opens caliphal restoration in resolution with high authority', () => {
  const endings = getAvailableEndings('resolution', {
    caliphalAuthority: 80,
    localDynastyPower: 30,
    religiousFragmentation: 25,
    persianResurgence: 20,
  })

  expect(endings).toContain('caliphal-restoration')
})

test('resolves persian order when dynasty power and resurgence dominate', () => {
  expect(
    resolveEnding('resolution', {
      caliphalAuthority: 20,
      localDynastyPower: 75,
      religiousFragmentation: 35,
      persianResurgence: 80,
    }),
  ).toBe('persian-order')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/struggle/engine/endings.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小结局规则**

关键实现：
- `getAvailableEndings` 只在 `resolution` 阶段开放结局候选
- `resolveEnding` 使用可解释阈值，不引入隐藏修正
- 结局定义继续由场景数据驱动

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/struggle/engine/endings.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/struggle/engine/endings.ts src/features/struggle/engine/endings.test.ts src/features/iranian-intermezzo/data/endings.ts
if git repo is available: git commit -m "feat: add struggle ending rules"
```

### Task 5: 实现行动定义、可用性检查与简单 AI

**Files:**
- Create: `src/features/game/types.ts`
- Create: `src/features/iranian-intermezzo/data/actions.ts`
- Create: `src/features/game/actions/checkActionAvailability.ts`
- Create: `src/features/game/actions/applyAction.ts`
- Create: `src/features/game/actions/applyAction.test.ts`
- Create: `src/features/game/ai.ts`

- [ ] **Step 1: 写失败测试，验证行动会改动指标与势力状态**

```ts
import { applyAction } from './applyAction'

test('support local nobles raises dynasty power and legitimacy', () => {
  const next = applyAction(baseState, {
    actorId: 'saffarids',
    actionId: 'court-local-nobles',
    targetRegionId: 'sistan',
  })

  expect(next.metrics.localDynastyPower).toBeGreaterThan(baseState.metrics.localDynastyPower)
  expect(next.factions.find((f) => f.id === 'saffarids')?.legitimacy).toBeGreaterThan(
    baseState.factions.find((f) => f.id === 'saffarids')!.legitimacy,
  )
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/game/actions/applyAction.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小行动系统与 AI 选择**

关键实现：
- 行动定义来自场景数据
- `checkActionAvailability` 只读状态，不修改状态
- `applyAction` 是纯函数状态转换
- `ai.ts` 采用简单权重策略，不做长程规划

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/game/actions/applyAction.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/game/types.ts src/features/game/actions/checkActionAvailability.ts src/features/game/actions/applyAction.ts src/features/game/actions/applyAction.test.ts src/features/game/ai.ts src/features/iranian-intermezzo/data/actions.ts
if git repo is available: git commit -m "feat: add faction actions and simple ai"
```

### Task 6: 实现系统化事件模板与选项结算

**Files:**
- Create: `src/features/iranian-intermezzo/data/events.ts`
- Create: `src/features/game/events/pickEvent.ts`
- Create: `src/features/game/events/applyEventOption.ts`
- Create: `src/features/game/events/pickEvent.test.ts`

- [ ] **Step 1: 写失败测试，验证事件按条件被选中**

```ts
import { pickEvent } from './pickEvent'

test('picks caliphal pressure when authority is low and player is defiant', () => {
  const event = pickEvent(stateWithLowAuthorityAndDefiantPlayer)
  expect(event?.id).toBe('caliphal-pressure')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/game/events/pickEvent.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小模板事件系统**

关键实现：
- 事件模板包含触发条件、权重、选项和结果映射
- 首版实现 6 到 8 个高价值系统化事件
- `applyEventOption` 复用已有指标与势力更新逻辑

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/game/events/pickEvent.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/iranian-intermezzo/data/events.ts src/features/game/events/pickEvent.ts src/features/game/events/applyEventOption.ts src/features/game/events/pickEvent.test.ts
if git repo is available: git commit -m "feat: add systemic struggle events"
```

### Task 7: 实现回合调度、存档与 Zustand store

**Files:**
- Create: `src/features/game/turns/advanceTurn.ts`
- Create: `src/features/game/turns/advanceTurn.test.ts`
- Create: `src/features/game/stores/gameStore.ts`
- Create: `src/features/game/storage/saveGame.ts`
- Create: `src/features/game/storage/loadGame.ts`
- Modify: `src/features/struggle/engine/index.ts`

- [ ] **Step 1: 写失败测试，验证单月推进顺序**

```ts
import { advanceTurn } from './advanceTurn'

test('advances one month through action, ai, metrics, phase, event, and ending checks', () => {
  const next = advanceTurn(baseState, playerChoices)

  expect(next.date.month).toBe(baseState.date.month + 1)
  expect(next.log.length).toBeGreaterThan(baseState.log.length)
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/game/turns/advanceTurn.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现调度与持久化接口**

关键实现：
- `advanceTurn` 固定顺序为：玩家行动 -> AI -> 指标更新 -> 阶段 -> 事件 -> 结局 -> 日期推进
- `gameStore.ts` 只封装状态持有与动作转发
- 存档先保存当前运行态 JSON

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/game/turns/advanceTurn.test.ts`
Expected: PASS

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add src/features/game/turns/advanceTurn.ts src/features/game/turns/advanceTurn.test.ts src/features/game/stores/gameStore.ts src/features/game/storage/saveGame.ts src/features/game/storage/loadGame.ts src/features/struggle/engine/index.ts
if git repo is available: git commit -m "feat: add turn loop and persistence"
```

### Task 8: 把最小布局升级为可玩的斗争界面

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/features/game/ui/layout/GameLayout.tsx`
- Modify: `src/features/game/ui/layout/GameLayout.test.tsx`
- Create: `src/features/game/ui/components/StruggleBar.tsx`
- Create: `src/features/game/ui/components/RegionMap.tsx`
- Create: `src/features/game/ui/components/FactionPanel.tsx`
- Create: `src/features/game/ui/components/ActionPanel.tsx`
- Create: `src/features/game/ui/components/EventPanel.tsx`
- Create: `src/features/game/ui/components/LogPanel.tsx`

- [ ] **Step 1: 写失败测试，验证最小布局包含四个主要面板**

```tsx
import { render, screen } from '@testing-library/react'
import GameLayout from './GameLayout'

test('renders struggle bar, region map, faction panel, and action panel', () => {
  render(<GameLayout />)

  expect(screen.getByText(/阶段/i)).toBeInTheDocument()
  expect(screen.getByText(/区域/i)).toBeInTheDocument()
  expect(screen.getByText(/势力/i)).toBeInTheDocument()
  expect(screen.getByText(/行动/i)).toBeInTheDocument()
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm.cmd run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现最小可玩界面**

关键实现：
- 顶部显示阶段与四条指标
- 中间显示抽象区域节点与控制者
- 左侧显示玩家与对手势力摘要
- 右侧显示行动、事件与斗争日志

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm.cmd run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: PASS

- [ ] **Step 5: 运行核心测试集并记录结果**

Run: `npm.cmd run test -- src/features/struggle/engine/createInitialState.test.ts src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts src/features/struggle/engine/endings.test.ts src/features/game/actions/applyAction.test.ts src/features/game/events/pickEvent.test.ts src/features/game/turns/advanceTurn.test.ts src/features/game/ui/layout/GameLayout.test.tsx`
Expected: PASS

- [ ] **Step 6: 提交或记录 deferred**

```bash
git add src/App.tsx src/features/game/ui/layout/GameLayout.tsx src/features/game/ui/layout/GameLayout.test.tsx src/features/game/ui/components/StruggleBar.tsx src/features/game/ui/components/RegionMap.tsx src/features/game/ui/components/FactionPanel.tsx src/features/game/ui/components/ActionPanel.tsx src/features/game/ui/components/EventPanel.tsx src/features/game/ui/components/LogPanel.tsx
if git repo is available: git commit -m "feat: add playable struggle ui"
```

### Task 9: 最终验证、文档对齐与执行交接

**Files:**
- Modify: `docs/superpowers/journal/global-dev-journal.md`
- Modify: `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`
- Review: `docs/superpowers/specs/2026-03-23-iranian-intermezzo-struggle-design.md`

- [ ] **Step 1: 追加教学日志，解释执行顺序与真实结果**

说明：记录为什么本轮采用“先整理文档结构，再做规则引擎，再上 UI”的顺序，以及哪些步骤因为环境限制 deferred。

- [ ] **Step 2: 校对术语一致性**

Run: `rg "Iranian Intermezzo|哈里发|波斯复兴|地方王朝|斗争" docs/superpowers`
Expected: `spec`、新 `plan`、`journal` 术语一致且无明显冲突。

- [ ] **Step 3: 运行 lint 与构建验证**

Run: `npm.cmd run lint`
Expected: PASS

Run: `npm.cmd run build`
Expected: PASS

- [ ] **Step 4: 记录执行交接说明**

说明：如果仍未初始化 git，明确说明哪些提交步骤被 deferred，以及下次恢复时应从哪一个 review checkpoint 继续。

- [ ] **Step 5: 提交或记录 deferred**

```bash
git add docs/superpowers src package.json vite.config.ts vitest.config.ts
if git repo is available: git commit -m "docs: finalize restart implementation plan and verification notes"
```


## 执行状态

- 2026-03-23 校正说明：本计划中的目录迁移与文件创建步骤属于历史执行记录；当前仓库现状以前文 `Current` / `现状备注` 为准。
- 已按当前计划完成 Task 1 到 Task 8 的实现与验证。
- Task 9 的文档对齐与最终验证已完成。
- 由于当前工作区不是 git 仓库，所有计划中的 commit 步骤均记为 deferred，待后续初始化 git 后补齐。
