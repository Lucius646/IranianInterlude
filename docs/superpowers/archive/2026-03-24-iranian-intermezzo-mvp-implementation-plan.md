# Iranian Intermezzo Struggle MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个以 Iranian Intermezzo 斗争机制为核心的前端单机 MVP，先实现可运行的斗争状态机、代表势力、抽象区域、基础行动、系统化事件和最小 UI。

**Architecture:** 采用 React + TypeScript + Vite + Zustand 的前端单机架构。所有场景内容尽量数据驱动，先建立通用 `struggle` 引擎，再让 `factions`、`regions`、`actions`、`events`、`turns` 通过明确接口向全局斗争状态机提供输入。UI 作为状态可视化和交互层，不承载核心规则。

**Tech Stack:** React, TypeScript, Vite, Zustand, Vitest, Testing Library, localStorage

---

## 文件结构映射

### 根目录与配置

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/index.css`

职责说明：
- 根配置文件负责建立可运行、可测试的前端工程。
- `src/App.tsx` 只负责初始化场景和装配布局，不直接承载斗争规则。

### 场景与领域数据

- Create: `src/features/iranian-intermezzo/data/phases.ts`
- Create: `src/features/iranian-intermezzo/data/endings.ts`
- Create: `src/features/iranian-intermezzo/data/factions.ts`
- Create: `src/features/iranian-intermezzo/data/regions.ts`
- Create: `src/features/iranian-intermezzo/data/actions.ts`
- Create: `src/features/iranian-intermezzo/data/events.ts`
- Create: `src/features/iranian-intermezzo/data/index.ts`

职责说明：
- 这些文件只保存波斯场景内容定义，不写运行态逻辑。
- 未来扩展其他区域斗争时，应新增平级场景目录，而不是修改引擎核心。

### 核心引擎

- Create: `src/features/struggle/types.ts`
- Create: `src/features/struggle/engine/createInitialState.ts`
- Create: `src/features/struggle/engine/metrics.ts`
- Create: `src/features/struggle/engine/phases.ts`
- Create: `src/features/struggle/engine/endings.ts`
- Create: `src/features/struggle/engine/log.ts`
- Create: `src/features/struggle/engine/index.ts`

职责说明：
- `types.ts` 定义跨模块的稳定接口。
- `metrics.ts` 负责四条斗争指标的增减与约束。
- `phases.ts` 负责阶段切换判断。
- `endings.ts` 负责结局开放与胜负判定。
- `log.ts` 负责生成玩家可见的斗争变化记录。

### 势力、区域、行动、事件与回合

- Create: `src/features/game/types.ts`
- Create: `src/features/game/ai.ts`
- Create: `src/features/game/turns/advanceTurn.ts`
- Create: `src/features/game/actions/applyAction.ts`
- Create: `src/features/game/actions/checkActionAvailability.ts`
- Create: `src/features/game/events/pickEvent.ts`
- Create: `src/features/game/events/applyEventOption.ts`
- Create: `src/features/game/stores/gameStore.ts`
- Create: `src/features/game/storage/saveGame.ts`
- Create: `src/features/game/storage/loadGame.ts`

职责说明：
- `gameStore.ts` 是前端运行态入口，但不应堆叠大量规则。
- `advanceTurn.ts` 负责调度顺序，是整个循环的唯一时序入口。
- `ai.ts` 只负责为非玩家势力挑选行动，不直接修改状态。

### UI

- Create: `src/features/game/ui/layout/GameLayout.tsx`
- Create: `src/features/game/ui/components/StruggleBar.tsx`
- Create: `src/features/game/ui/components/RegionMap.tsx`
- Create: `src/features/game/ui/components/FactionPanel.tsx`
- Create: `src/features/game/ui/components/ActionPanel.tsx`
- Create: `src/features/game/ui/components/EventPanel.tsx`
- Create: `src/features/game/ui/components/LogPanel.tsx`

职责说明：
- 所有 UI 组件只读取 store 和触发动作，不直接写规则计算。
- `RegionMap.tsx` 先用抽象节点图，不做写实地图。

### 测试

- Create: `src/features/struggle/engine/metrics.test.ts`
- Create: `src/features/struggle/engine/phases.test.ts`
- Create: `src/features/struggle/engine/endings.test.ts`
- Create: `src/features/game/actions/applyAction.test.ts`
- Create: `src/features/game/events/pickEvent.test.ts`
- Create: `src/features/game/turns/advanceTurn.test.ts`
- Create: `src/features/game/ui/layout/GameLayout.test.tsx`

职责说明：
- 先测引擎，再测时序，再做最小 UI 冒烟测试。
- 不在首版就写大量视觉快照测试。

### 文档

- Modify: `docs/superpowers/global-dev-journal.md`
- Create: `docs/superpowers/plans/2026-03-24-iranian-intermezzo-mvp-implementation-plan.md`

职责说明：
- `global-dev-journal.md` 持续追加教学日志。
- 当前计划文档用于执行阶段逐项勾选。

### Task 1: 建立前端工程与测试基线

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/index.css`

- [ ] **Step 1: 写一个最小 UI 冒烟测试**

```tsx
import { render, screen } from '@testing-library/react'
import App from '../../../src/App'

test('renders game shell title', () => {
  render(<App />)
  expect(screen.getByText(/Iranian Intermezzo/i)).toBeInTheDocument()
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: FAIL，提示工程或组件尚未建立。

- [ ] **Step 3: 初始化 Vite + React + Vitest 工程配置**

关键实现：
- `package.json` 定义 `dev`、`build`、`test`、`lint` 脚本
- 安装 `react`、`react-dom`、`zustand`、`vitest`、`@testing-library/react` 等依赖
- `src/App.tsx` 渲染一个最小标题壳子

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add package.json tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts vitest.config.ts index.html src/main.tsx src/App.tsx src/index.css src/features/game/ui/layout/GameLayout.test.tsx
git commit -m "chore: bootstrap struggle mvp frontend"
```

### Task 2: 建立斗争核心类型与初始场景数据

**Files:**
- Create: `src/features/struggle/types.ts`
- Create: `src/features/struggle/engine/createInitialState.ts`
- Create: `src/features/iranian-intermezzo/data/phases.ts`
- Create: `src/features/iranian-intermezzo/data/endings.ts`
- Create: `src/features/iranian-intermezzo/data/factions.ts`
- Create: `src/features/iranian-intermezzo/data/regions.ts`
- Create: `src/features/iranian-intermezzo/data/index.ts`
- Test: `src/features/struggle/engine/metrics.test.ts`

- [ ] **Step 1: 写失败测试，验证初始状态可被正确创建**

```ts
import { createInitialState } from './createInitialState'
import { iranianIntermezzoScenario } from '../../iranian-intermezzo/data'

test('creates initial struggle state from scenario data', () => {
  const state = createInitialState(iranianIntermezzoScenario)
  expect(state.phaseId).toBe('turmoil')
  expect(state.factions.length).toBe(4)
  expect(state.regions.length).toBeGreaterThanOrEqual(8)
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/struggle/engine/metrics.test.ts`
Expected: FAIL，提示缺少模块或导出。

- [ ] **Step 3: 实现最小类型系统和场景数据**

关键实现：
- `StruggleMetricKey` 固定为四条主指标
- `ScenarioDefinition` 聚合 phases、endings、factions、regions
- 波斯场景数据先用静态对象定义
- `createInitialState` 只负责把场景数据转成运行态

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/struggle/engine/metrics.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/struggle/types.ts src/features/struggle/engine/createInitialState.ts src/features/iranian-intermezzo/data/phases.ts src/features/iranian-intermezzo/data/endings.ts src/features/iranian-intermezzo/data/factions.ts src/features/iranian-intermezzo/data/regions.ts src/features/iranian-intermezzo/data/index.ts src/features/struggle/engine/metrics.test.ts
git commit -m "feat: add initial iranian intermezzo scenario data"
```

### Task 3: 实现指标更新与阶段切换规则

**Files:**
- Create: `src/features/struggle/engine/metrics.ts`
- Create: `src/features/struggle/engine/phases.ts`
- Create: `src/features/struggle/engine/log.ts`
- Test: `src/features/struggle/engine/metrics.test.ts`
- Test: `src/features/struggle/engine/phases.test.ts`

- [ ] **Step 1: 写失败测试，覆盖指标裁剪和阶段切换**

```ts
import { applyMetricChanges } from './metrics'
import { resolveNextPhase } from './phases'

test('clamps struggle metrics between 0 and 100', () => {
  expect(applyMetricChanges({ caliphalAuthority: 95 }, { caliphalAuthority: 20 })).toEqual({ caliphalAuthority: 100 })
})

test('moves from turmoil to contest when thresholds are met', () => {
  expect(resolveNextPhase('turmoil', {
    caliphalAuthority: 45,
    localDynastyPower: 55,
    religiousFragmentation: 50,
    persianResurgence: 45,
  })).toBe('contestation')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小规则引擎**

关键实现：
- `applyMetricChanges` 统一处理增减、裁剪和日志记录输入
- `resolveNextPhase` 只依赖当前阶段与四条指标，不读取 UI 状态
- `log.ts` 输出玩家可读的阶段变化说明

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/struggle/engine/metrics.ts src/features/struggle/engine/phases.ts src/features/struggle/engine/log.ts src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts
git commit -m "feat: add struggle metric and phase engine"
```

### Task 4: 实现结局判定与胜利路径开放

**Files:**
- Create: `src/features/struggle/engine/endings.ts`
- Test: `src/features/struggle/engine/endings.test.ts`
- Modify: `src/features/iranian-intermezzo/data/endings.ts`

- [ ] **Step 1: 写失败测试，覆盖结局开放和结局达成**

```ts
import { getAvailableEndings, resolveEnding } from './endings'

test('opens restoration ending in finale phase with high caliphal authority', () => {
  const endings = getAvailableEndings('resolution', {
    caliphalAuthority: 80,
    localDynastyPower: 30,
    religiousFragmentation: 25,
    persianResurgence: 20,
  })
  expect(endings).toContain('caliphal-restoration')
})

test('resolves persian order ending when dynasty and resurgence dominate', () => {
  expect(resolveEnding('resolution', {
    caliphalAuthority: 20,
    localDynastyPower: 75,
    religiousFragmentation: 35,
    persianResurgence: 80,
  })).toBe('persian-order')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/struggle/engine/endings.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小结局规则**

关键实现：
- `getAvailableEndings` 只判断当前是否进入 `resolution`
- `resolveEnding` 根据指标阈值和玩家势力状态选择结局
- 规则先保持简单且可解释，不要引入过多隐藏修正

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/struggle/engine/endings.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/struggle/engine/endings.ts src/features/struggle/engine/endings.test.ts src/features/iranian-intermezzo/data/endings.ts
git commit -m "feat: add struggle ending rules"
```

### Task 5: 实现行动系统与 AI 行动选择

**Files:**
- Create: `src/features/game/types.ts`
- Create: `src/features/game/actions/checkActionAvailability.ts`
- Create: `src/features/game/actions/applyAction.ts`
- Create: `src/features/game/ai.ts`
- Create: `src/features/iranian-intermezzo/data/actions.ts`
- Test: `src/features/game/actions/applyAction.test.ts`

- [ ] **Step 1: 写失败测试，验证行动会改动指标与区域状态**

```ts
import { applyAction } from './applyAction'

test('support local nobles raises local dynasty power and legitimacy', () => {
  const next = applyAction(baseState, {
    actorId: 'saffarids',
    actionId: 'court-local-nobles',
    targetRegionId: 'sistan',
  })
  expect(next.metrics.localDynastyPower).toBeGreaterThan(baseState.metrics.localDynastyPower)
  expect(next.factions.find(f => f.id === 'saffarids')?.legitimacy).toBeGreaterThan(0)
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/game/actions/applyAction.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现行动可用性与结果应用**

关键实现：
- 可用性检查依赖势力、区域、阶段和资源
- `applyAction` 只做纯函数状态转换
- `ai.ts` 先采用权重选择，不做复杂规划

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/game/actions/applyAction.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/game/types.ts src/features/game/actions/checkActionAvailability.ts src/features/game/actions/applyAction.ts src/features/game/ai.ts src/features/iranian-intermezzo/data/actions.ts src/features/game/actions/applyAction.test.ts
git commit -m "feat: add faction actions and simple ai"
```

### Task 6: 实现系统化事件模板与选项结算

**Files:**
- Create: `src/features/game/events/pickEvent.ts`
- Create: `src/features/game/events/applyEventOption.ts`
- Create: `src/features/iranian-intermezzo/data/events.ts`
- Test: `src/features/game/events/pickEvent.test.ts`

- [ ] **Step 1: 写失败测试，验证模板事件可按条件被选中**

```ts
import { pickEvent } from './pickEvent'

test('picks caliphal pressure event when authority is low and player is defiant', () => {
  const event = pickEvent(stateWithLowAuthorityAndDefiantPlayer)
  expect(event?.id).toBe('caliphal-pressure')
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/game/events/pickEvent.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现最小模板事件系统**

关键实现：
- 事件模板包含触发条件、权重、选项和结果映射
- 先实现 6 到 8 个高价值系统化事件
- `applyEventOption` 通过已有指标与势力修改函数更新状态

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/game/events/pickEvent.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/game/events/pickEvent.ts src/features/game/events/applyEventOption.ts src/features/iranian-intermezzo/data/events.ts src/features/game/events/pickEvent.test.ts
git commit -m "feat: add systemic struggle events"
```

### Task 7: 实现回合调度、存档和 Zustand store

**Files:**
- Create: `src/features/game/turns/advanceTurn.ts`
- Create: `src/features/game/stores/gameStore.ts`
- Create: `src/features/game/storage/saveGame.ts`
- Create: `src/features/game/storage/loadGame.ts`
- Test: `src/features/game/turns/advanceTurn.test.ts`

- [ ] **Step 1: 写失败测试，验证单月推进顺序**

```ts
import { advanceTurn } from './advanceTurn'

test('advances one month through action, ai, metrics, event, and ending checks', () => {
  const next = advanceTurn(baseState, playerChoices)
  expect(next.date.month).toBe(baseState.date.month + 1)
  expect(next.log.length).toBeGreaterThan(baseState.log.length)
})
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm run test -- src/features/game/turns/advanceTurn.test.ts`
Expected: FAIL

- [ ] **Step 3: 实现回合调度与持久化接口**

关键实现：
- `advanceTurn` 固定调度顺序：玩家行动 -> AI -> 区域更新 -> 指标更新 -> 阶段 -> 事件 -> 结局
- `gameStore.ts` 只封装调用，不重写规则
- 存档先只保存当前场景运行态 JSON

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/game/turns/advanceTurn.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/features/game/turns/advanceTurn.ts src/features/game/stores/gameStore.ts src/features/game/storage/saveGame.ts src/features/game/storage/loadGame.ts src/features/game/turns/advanceTurn.test.ts
git commit -m "feat: add turn loop and persistence"
```

### Task 8: 实现最小可玩 UI

**Files:**
- Create: `src/features/game/ui/layout/GameLayout.tsx`
- Create: `src/features/game/ui/components/StruggleBar.tsx`
- Create: `src/features/game/ui/components/RegionMap.tsx`
- Create: `src/features/game/ui/components/FactionPanel.tsx`
- Create: `src/features/game/ui/components/ActionPanel.tsx`
- Create: `src/features/game/ui/components/EventPanel.tsx`
- Create: `src/features/game/ui/components/LogPanel.tsx`
- Modify: `src/App.tsx`
- Test: `src/features/game/ui/layout/GameLayout.test.tsx`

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

Run: `npm run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现最小可玩界面**

关键实现：
- 顶部显示阶段与四条指标
- 中间显示抽象区域节点和控制者
- 左侧显示玩家与主要对手势力摘要
- 右侧显示可选行动、当前事件和斗争日志

- [ ] **Step 4: 运行测试并确认通过**

Run: `npm run test -- src/features/game/ui/layout/GameLayout.test.tsx`
Expected: PASS

- [ ] **Step 5: 运行核心测试集**

Run: `npm run test -- src/features/struggle/engine/metrics.test.ts src/features/struggle/engine/phases.test.ts src/features/struggle/engine/endings.test.ts src/features/game/actions/applyAction.test.ts src/features/game/events/pickEvent.test.ts src/features/game/turns/advanceTurn.test.ts src/features/game/ui/layout/GameLayout.test.tsx`
Expected: PASS

- [ ] **Step 6: 提交**

```bash
git add src/App.tsx src/features/game/ui/layout/GameLayout.tsx src/features/game/ui/components/StruggleBar.tsx src/features/game/ui/components/RegionMap.tsx src/features/game/ui/components/FactionPanel.tsx src/features/game/ui/components/ActionPanel.tsx src/features/game/ui/components/EventPanel.tsx src/features/game/ui/components/LogPanel.tsx src/features/game/ui/layout/GameLayout.test.tsx
git commit -m "feat: add playable struggle mvp ui"
```

### Task 9: 文档收尾与验证

**Files:**
- Modify: `docs/superpowers/global-dev-journal.md`
- Modify: `docs/superpowers/specs/2026-03-24-iranian-intermezzo-struggle-design.md`
- Modify: `docs/superpowers/plans/2026-03-24-iranian-intermezzo-mvp-implementation-plan.md`

- [ ] **Step 1: 追加教学日志，记录执行前置上下文**

说明：总结为什么计划采用先引擎后 UI 的顺序，以及每个任务如何对应 spec。

- [ ] **Step 2: 校对 spec 与 plan 的术语一致性**

Run: `rg "Iranian Intermezzo|哈里发|波斯复兴|地方王朝" docs/superpowers`
Expected: 能看到 spec、plan、journal 中术语一致且无明显冲突。

- [ ] **Step 3: 记录执行建议**

说明：在 plan 文件或交接说明中标记推荐执行方式为逐任务执行，不要并行改动共享核心文件。

- [ ] **Step 4: 提交**

```bash
git add docs/superpowers/global-dev-journal.md docs/superpowers/specs/2026-03-24-iranian-intermezzo-struggle-design.md docs/superpowers/plans/2026-03-24-iranian-intermezzo-mvp-implementation-plan.md
git commit -m "docs: add iranian intermezzo mvp implementation plan"
```
