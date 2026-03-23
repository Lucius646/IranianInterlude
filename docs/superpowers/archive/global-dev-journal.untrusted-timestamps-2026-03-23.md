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
