# Changelog

## [0.5.0] - 2026-06-11

- 新增样板间 `examples/detail-page`(标准详情页):页头 + Descriptions + Tabs(审批流程 Steps / 预算明细表 / 变更历史 Timeline),含渲染截图。
- 新增样板间 `examples/dashboard`(管理驾驶舱):4 指标卡 + 两列图表(`@ant-design/charts`)+ 明细表,锚金仅用于核心指标,含渲染截图。
- `examples/` 至此覆盖 `DESIGN.md §6` 定义的全三类标准页面(列表页 / 详情页 / 驾驶舱)。
- 新增依赖 `@ant-design/charts`;预览入口 `src/main.tsx` 增加页面切换器与 `?page=` 直链。
- 三页均经 Playwright 实测渲染、零控制台报错后截图。

## [0.4.0] - 2026-06-11

- 新增可运行预览环境:Vite + React + TypeScript(`package.json` / `vite.config.ts` / `tsconfig.json` / `index.html` / `src/main.tsx`),`npm install && npm run dev` 即可在 `http://localhost:5173/` 预览样板间。
- 新增 `examples/list-page/screenshot.png`:列表页渲染截图(Playwright 实测,表格 6 行、零控制台报错)。
- README 补充"本地预览样板间"运行说明。

## [0.3.0] - 2026-06-11

- 项目更名:`design-system` → `business-design-system`(仓库名、本地目录、README 标题)。skill 名与目录 `.claude/skills/design-system/` 保持不变。

## [0.2.0] - 2026-06-11

去品牌化:移除"招商金科/招商局/CMFT"相关命名,改为面向企业级 B 端的通用设计系统。色值与设计规则全部保持不变。

- 项目更名:`cmft-design` → `design-system`
- 主题导出符号更名:`cmftTheme` → `dsTheme`(README / DESIGN.md / SKILL.md / examples 同步)
- 品牌色名更名:"招商蓝" → "海蓝"(色值 `#0E5FB4` 不变);"深港蓝""锚金"等海洋系色名保留
- Skill 名更名:`cmft-design-system` → `design-system`

## [0.1.0] - 2026-06-10

初始版本。

- 新增 `DESIGN.md`:基于 Ant Design 5.x 的完整设计规范,海洋系品牌配色(海蓝 #0E5FB4 / 深港蓝 #0B3C63 / 锚金 #B98A2E),海雾灰中性色体系,组件与布局规则
- 新增 `tokens/theme.ts`:antd ConfigProvider 主题配置 + 图表色板 + 布局常量
- 新增 `.claude/skills/design-system/SKILL.md`:Claude Code 执行守则
- 新增 `examples/list-page`:标准列表页样板间(查询区 + 表格 + 工具栏)
