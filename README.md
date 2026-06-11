# business-design-system

企业级 B 端前端设计系统:基于 Ant Design 5.x 设计语言 + 海洋系品牌定制。

**一份规范,三种译本,四类读者:**

| 文件 | 角色 | 读者 |
|---|---|---|
| `DESIGN.md` | 规范本体(讲道理),唯一事实来源 | 人;Claude Design onboarding |
| `tokens/theme.ts` | 规范的代码化(存数值) | 业务项目运行时 import |
| `.claude/skills/design-system/SKILL.md` | 执行守则(下指令) | Claude Code |
| `examples/` | 样板间(给实例) | 新同事、Claude Design、页面验收 |

## 本地预览样板间

本仓库自带 Vite + React + TypeScript 环境,可直接在浏览器查看 `examples/` 的样板页面:

```bash
npm install
npm run dev      # 启动后访问 http://localhost:5173/
```

入口(`src/main.tsx`)顶部带切换器,覆盖 `DESIGN.md §6` 定义的三类标准页面;也可用 `?page=` 直链单页(`?page=list` / `?page=detail` / `?page=dashboard`)。

| 页面 | 路径 | 预览 |
|---|---|---|
| 列表页 | [`examples/list-page`](examples/list-page) | ![列表页](examples/list-page/screenshot.png) |
| 详情页 | [`examples/detail-page`](examples/detail-page) | ![详情页](examples/detail-page/screenshot.png) |
| 驾驶舱 | [`examples/dashboard`](examples/dashboard) | ![驾驶舱](examples/dashboard/screenshot.png) |

## 快速使用

**业务项目接入主题:**

```tsx
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { dsTheme } from './theme'; // 从本仓库 tokens/theme.ts 同步

<ConfigProvider theme={dsTheme} locale={zhCN}>
  <App />
</ConfigProvider>
```

依赖:`antd@^5` `@ant-design/icons` `@ant-design/charts` `dayjs`

**Claude Design onboarding:** 上传 `DESIGN.md` + `examples/` 截图,提取组织设计系统。

**Claude Code:** 将 `.claude/skills/design-system/` 复制(或软链)到业务仓库的 `.claude/skills/` 下。

## 修改规范的纪律

1. `DESIGN.md` 与 `tokens/theme.ts` 必须在**同一个 commit** 中同步修改;
2. 变更记录写入 `CHANGELOG.md`(谁、何时、为什么);
3. 视觉变更需经设计系统负责人 review 后合并。
