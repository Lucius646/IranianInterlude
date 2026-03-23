# 开发教学日志

## 使用说明

这份日志重新承担两件事：
- 作为当前项目的主教学日志，保留从设计到实现的工作流主链。
- 作为可信记录入口，明确区分“回补记录”和“实时记录”。

记录规则：
- 凡是根据当前文件、代码和验证结果回补出来的历史过程，统一标记为“回补记录”。
- 凡是本次修正时真实发生的动作，使用真实时间。
- 不再伪造看似精确但实际上无法证明的分钟级时间线。

当前主线文件：
- 设计基线：`docs/superpowers/specs/2026-03-23-iranian-intermezzo-struggle-design.md`
- 执行基线：`docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`
- 主教学日志：`docs/superpowers/journal/global-dev-journal.md`

相关归档：
- 不可信旧日志：`docs/superpowers/archive/global-dev-journal.untrusted-timestamps-2026-03-23.md`
- 本次重建前备份：`docs/superpowers/archive/global-dev-journal.pre-workflow-recovery-2026-03-23.md`

## 回补记录 | 阶段：Brainstorming

**阶段说明：**
这一阶段的任务，是先把“想做一个类似参考项目的新游戏”收束成明确的设计方向，而不是直接开始写代码。

**当时的核心问题：**
用户最初提出想模仿参考项目，但机制采用 `CK3` 的 `Iranian Intermezzo`。如果没有先做设计收束，项目很容易误入“简化版 CK3 全复刻”，范围会立刻失控。

**关键设计决策：**
- 项目不做完整 `CK3-like` 角色扮演系统，而是做 `Struggle-first` 的区域斗争原型。
- 以《Legacy of Persia》DLC 中的 `Iranian Intermezzo` 为正式设计基准，而不是泛化的“9 世纪波斯历史题材”。
- 玩家视角采用“家族意志”，但首版所有系统都为斗争状态机服务。
- 优先复刻的是“全局斗争条 + 阶段切换”的机制，而不是人物婚姻、继承或深角色扮演。
- 代表势力只保留少数关键参与者，哈里发秩序阵营在 MVP 中定位为半系统势力。
- 事件系统首版以系统化模板为主，而不是大量脚本化历史事件。

**为什么这些决策重要：**
这一步直接决定了项目是“一个可扩展的区域斗争框架”，还是“一个一开始就会被复杂度拖死的 CK3 模仿品”。

**产出物：**
最终形成了现在仍在使用的设计基线：
- `docs/superpowers/specs/2026-03-23-iranian-intermezzo-struggle-design.md`

**你应该学到什么：**
在历史策略项目里，最重要的不是先补资料量，而是先确定“哪一层机制才是产品中心”。这一步做错，后面所有开发都会跑偏。

## 回补记录 | 阶段：Writing Plans

**阶段说明：**
这一阶段的任务，是把已经确认的设计拆成可以逐步验证的实现计划，而不是把设计文档直接当任务列表使用。

**当时的核心问题：**
项目中途发生过文档链路混乱和日志污染，所以执行计划不能只追求“列出功能”，还必须兼顾工作流重建、文档结构整理和验证门槛前置。

**关键计划决策：**
- 保留已经稳定的 `spec`，但重写 `plan`。
- 文档目录拆成 `specs/`、`plans/`、`journal/`、`archive/` 四层。
- 主日志固定为 `docs/superpowers/journal/global-dev-journal.md`。
- 采用“引擎优先 + 审查点前置”的执行方式。
- 任务顺序定为：
  - Task 1：整理文档结构
  - Task 2：收紧运行态类型与初始化边界
  - Task 3：指标、日志与阶段规则
  - Task 4：结局规则
  - Task 5：行动与简单 AI
  - Task 6：系统化事件
  - Task 7：回合调度、存档与 store
  - Task 8：最小可玩 UI
  - Task 9：最终验证与文档对齐

**产出物：**
当前执行基线：
- `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`

**你应该学到什么：**
好的计划不是“功能清单”，而是“带验证门槛的执行顺序”。尤其是在范围容易失控的项目里，顺序本身就是设计的一部分。

## 回补记录 | 阶段：Executing Plans

**阶段说明：**
这一阶段的任务，是把 `Struggle-first` 设计落成最小可运行 MVP，并且让核心行为可以被测试验证。

**当前可从代码和计划中验证的实现结果：**
- 已完成 Task 1 到 Task 9。
- 当前工作区不是 `git` 仓库，因此提交步骤统一记为 deferred。

**实现主线摘要：**
- 文档结构已经整理到：`docs/superpowers/specs/`、`docs/superpowers/plans/`、`docs/superpowers/journal/`、`docs/superpowers/archive/`。
- 斗争核心引擎已经建立，包括：
  - `src/features/struggle/types.ts`
  - `src/features/struggle/engine/createInitialState.ts`
  - `src/features/struggle/engine/metrics.ts`
  - `src/features/struggle/engine/phases.ts`
  - `src/features/struggle/engine/endings.ts`
  - `src/features/struggle/engine/log.ts`
  - `src/features/struggle/engine/index.ts`
- Iranian Intermezzo 场景数据已经建立，包括代表势力、区域、阶段、结局、行动和事件定义。
- 游戏层已经建立，包括行动应用、事件挑选、事件结算、简单 AI、月推进、store 和本地存档接口。
- UI 已经从占位布局升级为可玩的斗争界面，包括阶段栏、区域面板、势力面板、行动面板、事件面板和日志面板。

**验证结果：**
从当前代码状态和此前验证记录可以确认：
- 核心测试集已通过
- `npm.cmd run lint` 已通过
- `npm.cmd run build` 已通过

**为什么这一段要写进主日志：**
如果主日志只记“最后产物是什么”，用户看不到设计是如何一步步收束为可运行系统的，教学价值就会丢失。

**你应该学到什么：**
执行阶段真正重要的不是“做了很多文件”，而是每个阶段都把上层复杂度建立在已经验证的下层规则之上。

## [2026-03-23 18:13] | 阶段：Verification and Completion

**阶段说明：**
这一阶段的目标，是确认当前 MVP 是否已经达到“可运行、可验证、可继续迭代”的状态，而不是只停留在主观判断。

**当前问题：**
在重建工作流和连续实现后，需要重新建立一份可信的主日志入口，避免旧日志里不准确的时间戳继续污染后续记录。

**当前已知信息：**
- 当前系统时间核对结果是 `2026-03-23 18:13:54 +08:00`
- 旧主日志时间戳不可信，原因是其中相当一部分是后补写入，不是实时落盘
- 当前仓库已经完成从场景初始化、指标与阶段规则、结局、行动、事件、回合推进到最小 UI 的实现
- 当前工作区仍然不是 `git` 仓库，所以提交步骤仍然是 deferred

**为什么现在做这一步：**
如果不先重建可信主日志，后续任何记录都会继续叠加在不可信时间线上，用户无法判断哪些内容是真实过程、哪些是事后修补。

**关键动作：**
归档旧主日志，并建立新的可信主日志入口，只保留已经被验证过的当前状态与后续真实记录规则。

**命令与含义：**
- `Get-Date -Format "yyyy-MM-dd HH:mm:ss zzz"`：核对当前真实系统时间，作为新主日志的基准点。
- `Copy-Item docs/superpowers/journal/global-dev-journal.md docs/superpowers/archive/global-dev-journal.untrusted-timestamps-2026-03-23.md -Force`：保留旧日志作为历史材料，但明确标记其时间戳不可信。

**结果：**
- 旧日志已降级为历史参考材料
- 新主日志重新建立
- 当前 MVP 的可信状态已经有了新的干净入口

**你现在应该理解什么：**
一份教学日志最重要的是可信度，不是篇幅。只要时间和事件对应关系不可靠，它就不能继续充当主记录。

## [2026-03-23 18:18] | 阶段：Systematic Debugging

**阶段说明：**
这一阶段的目标，不是修改功能代码，而是把当前仍在生效的文档和仓库现状重新对齐，消除会误导阅读者的状态错位。

**当前问题：**
主日志已经切断了不可信时间线，但当前主线 `plan` 仍保留了一些“像未来步骤”的历史迁移描述，容易让人误读成目录迁移还没有发生。

**当前已知信息：**
- 当前真实系统时间再次核对为 `2026-03-23 18:18:52 +08:00`
- `spec` 正文内容干净，核心设计没有发现受旧日志污染的表述
- 当前问题主要在 `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`
- `docs/superpowers/journal/` 与 `docs/superpowers/archive/` 目录都已经真实存在

**关键动作：**
把主计划中的文档结构段和 Task 1 改成“现状优先”的写法，并明确这些条目是历史执行记录，不再暗示它们尚未执行。

**结果：**
- 主 `plan` 会优先展示当前目录结构和当前主日志路径
- Task 1 被重新标注为历史执行记录，而不是待执行动作
- 主线文档之间的可信度和可读性重新对齐

**你现在应该理解什么：**
文档修正不只是修日期。只要“当前现状”和“文档语气”不一致，读者就会继续怀疑整套记录是否可靠。

## [2026-03-23 18:43] | 阶段：Systematic Debugging

**阶段说明：**
这一阶段继续处理文档链路问题，但这次的重点从“可信度”转向“工作流保存完整性”。

**当前问题：**
用户指出，虽然文档被矫正了，但 `brainstorming`、`writing-plans` 和 `executing-plans` 的主工作流没有完整保存在主日志里，导致教学链路断裂。

**当前已知信息：**
- 当前真实系统时间核对结果是 `2026-03-23 18:43:03 +08:00`
- 先前主日志过度强调“可信度修复”，削弱了工作流主链
- `spec`、`plan`、代码结构和验证结果仍然足够支持一次诚实的工作流回补

**关键动作：**
- 先备份当前主日志到 `docs/superpowers/archive/global-dev-journal.pre-workflow-recovery-2026-03-23.md`
- 再重建主日志，把设计、计划、执行这三段主工作流重新写回主日志，并明确标记为“回补记录”

**技术决策：**
不追求伪造完整分钟级时间轴，而是优先恢复工作流结构本身。也就是说，宁可诚实地写“这是回补记录”，也不再写一个看起来完整但并不真实的流程故事。

**结果：**
- 主日志重新拥有从设计到实现的完整教学主链
- 可信度和教学性同时保留下来
- 以后继续写日志时，可以在这条主链后面自然追加新的实时记录

**下一步：**
如果继续推进项目，就在这份主日志后面追加新的实时开发记录；如果继续整理文档，则优先只修主线文档，不再破坏工作流主链。
## [2026-03-23 18:43] | 阶段：Verification and Completion

**阶段说明：**
这一阶段的任务，是把当前本地项目从“只有文件目录”推进到“有版本控制基线”的状态，避免后续工作继续缺少提交历史。

**当前问题：**
用户要求直接建立 `git` 仓库并完成登录链路，但当前目录还没有 `.git`，也没有 `.gitignore`，如果直接提交会把 `node_modules` 和 `dist` 一并纳入版本控制。

**当前已知信息：**
- 当前工作目录 `E:\LuciusProject\IranianInterlude` 还不是 `git` 仓库
- 机器上没有 `gh`
- 机器上存在 `git credential-manager`
- 全局 `git` 身份已经配置为 `Lucius646 <wuyn66@sysu.edu>`

**关键动作：**
- 先补 `.gitignore`，把依赖目录和构建产物排除在版本控制之外
- 再初始化本地仓库并生成首个提交
- 最后尝试拉起 GitHub 登录链路，为后续远程推送做准备

**你现在应该理解什么：**
建仓的正确顺序不是“先登录再说”，而是先把本地版本控制边界整理干净，再开始提交和远程操作。
