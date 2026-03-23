# 开发教学日志

## 可信度说明

这份日志从现在开始重新作为主日志使用。

以下内容明确成立：
- 当前主线设计文档是 `docs/superpowers/specs/2026-03-23-iranian-intermezzo-struggle-design.md`
- 当前主线实现计划是 `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`
- 当前代码已经实现最小可运行的 Iranian Intermezzo MVP 闭环
- 核心测试、`lint` 和 `build` 已通过

以下内容不再成立：
- 旧主日志中的逐条时间戳不可视为真实时间线
- 旧主日志中的部分路径引用与当时目录结构有关，不能直接当作现行路径基准

旧日志已归档到：
- `docs/superpowers/archive/global-dev-journal.untrusted-timestamps-2026-03-23.md`

后续规则：
- 只记录真实发生且已验证的关键节点
- 如果某条记录是回补的，会明确写“回补记录”或“近似时间”
- 不再伪造精确到分钟的时间线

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

**文件与角色：**
- `docs/superpowers/journal/global-dev-journal.md`：从这一刻起重新作为可信主日志使用。
- `docs/superpowers/archive/global-dev-journal.untrusted-timestamps-2026-03-23.md`：保存旧日志，供需要时参考内容，但不再作为真实时间线依据。
- `docs/superpowers/specs/2026-03-23-iranian-intermezzo-struggle-design.md`：当前可信设计基线。
- `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`：当前可信执行基线。

**技术决策：**
不再试图为旧日志补“看起来精确”的时间，而是明确切断不可信时间线。从现在开始，日志以真实性优先，而不是以连续性优先。

**结果：**
- 旧日志已降级为历史参考材料
- 新主日志重新建立
- 当前 MVP 的可信状态已经有了新的干净入口

**你现在应该理解什么：**
一份教学日志最重要的是可信度，不是篇幅。只要时间和事件对应关系不可靠，它就不能继续充当主记录。

**下一步：**
如果继续开发，就从这份新主日志开始只记录真实发生的关键节点；如果先做流程收尾，则下一步是初始化 `git` 并补正式提交历史。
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

**为什么现在做这一步：**
如果只修主日志、不修当前仍在引用的主计划，用户仍会在阅读计划时看到“Move”一类已完成动作，从而继续怀疑文档是否可信。

**关键动作：**
把主计划中的文档结构段和 Task 1 改成“现状优先”的写法，并明确这些条目是历史执行记录，不再暗示它们尚未执行。

**命令与含义：**
- `rg -n "2026-03-24|global-dev-journal|session-handoff|Move:" docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`：定位当前主计划中仍然容易造成误读的历史路径和动作描述。
- `Get-ChildItem docs/superpowers -Recurse | Select-Object FullName`：确认当前真实目录结构，确保文档修正基于现状而不是记忆。

**文件与角色：**
- `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`：当前可信执行基线，需要和仓库现状对齐。
- `docs/superpowers/journal/global-dev-journal.md`：记录这次文档校正本身，解释为什么要修，而不只是记“改了什么”。

**技术决策：**
不重写 `spec`，因为设计内容本身没有失真；只校正当前主 `plan` 的状态表达，并继续把历史痕迹保留在 `archive/`。

**结果：**
- 主 `plan` 现在会优先展示当前目录结构和当前主日志路径
- Task 1 被重新标注为历史执行记录，而不是待执行动作
- 主线文档之间的可信度和可读性重新对齐

**你现在应该理解什么：**
文档修正不只是修日期。只要“当前现状”和“文档语气”不一致，读者就会继续怀疑整套记录是否可靠。

**下一步：**
继续开发时，只需要维护新的主日志和当前主计划；历史迁移细节保留在计划原始步骤和 `archive/` 中即可。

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

**为什么现在做这一步：**
如果只修主日志、不修当前仍在引用的主计划，用户仍会在阅读计划时看到“Move”一类已完成动作，从而继续怀疑文档是否可信。

**关键动作：**
把主计划中的文档结构段和 Task 1 改成“现状优先”的写法，并明确这些条目是历史执行记录，不再暗示它们尚未执行。

**命令与含义：**
- `rg -n "2026-03-24|global-dev-journal|session-handoff|Move:" docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`：定位当前主计划中仍然容易造成误读的历史路径和动作描述。
- `Get-ChildItem docs/superpowers -Recurse | Select-Object FullName`：确认当前真实目录结构，确保文档修正基于现状而不是记忆。

**文件与角色：**
- `docs/superpowers/plans/2026-03-23-iranian-intermezzo-mvp-restart-implementation-plan.md`：当前可信执行基线，需要和仓库现状对齐。
- `docs/superpowers/journal/global-dev-journal.md`：记录这次文档校正本身，解释为什么要修，而不只是记“改了什么”。

**技术决策：**
不重写 `spec`，因为设计内容本身没有失真；只校正当前主 `plan` 的状态表达，并继续把历史痕迹保留在 `archive/`。

**结果：**
- 主 `plan` 现在会优先展示当前目录结构和当前主日志路径
- Task 1 被重新标注为历史执行记录，而不是待执行动作
- 主线文档之间的可信度和可读性重新对齐

**你现在应该理解什么：**
文档修正不只是修日期。只要“当前现状”和“文档语气”不一致，读者就会继续怀疑整套记录是否可靠。

**下一步：**
继续开发时，只需要维护新的主日志和当前主计划；历史迁移细节保留在计划原始步骤和 `archive/` 中即可。
