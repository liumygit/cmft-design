---
name: cmft-design-system
description: 招商金科前端设计系统执行守则。在本组织任何仓库中创建、修改前端页面或组件(React/antd)时必须遵守。涉及 UI、页面、样式、配色、组件的任务一律先读本文件。
---

# 招商金科设计系统 —— Claude Code 执行守则

本文件是行为指令。设计依据和理由见仓库根目录 `DESIGN.md`;遇到本文件未覆盖的设计判断,查阅 `DESIGN.md` 对应章节,仍无法判断时询问用户,禁止自行发明样式。

## 强制规则

1. **主题接入**:任何新前端项目入口必须用 `<ConfigProvider theme={cmftTheme} locale={zhCN}>` 包裹,`cmftTheme` 从设计系统仓库 `tokens/theme.ts` 引入(或本项目内的同步副本)。
2. **禁止硬编码颜色**:代码中禁止出现任何十六进制色值。品牌色用 `brand.primary` / `brand.deep` / `brand.gold`;其余颜色一律依赖 antd token 自动派生;图表用 `chartPalette`。
3. **禁止第二套 UI 库**:组件只用 `antd@^5` + `@ant-design/icons` + `@ant-design/charts`。禁止引入 MUI、Element、自建组件库;antd 无法满足时先组合现有组件,仍不行则向用户说明。
4. **禁止修改 antd 源码**:不改 node_modules,不用 `!important` 覆盖 antd 样式。定制只通过 `ConfigProvider` 的 token 与 components 配置。
5. **锚金纪律**:`brand.gold` 单屏最多出现一处,仅用于驾驶舱核心指标等"全场唯一重点"。

## 组件规则(摘要,完整版见 DESIGN.md §5)

- **Button**:每个区块仅一个 `type="primary"`;危险操作 `danger` + Popconfirm 二次确认;表格行内操作用 `type="link"`,≥3 个收进 Dropdown。
- **Table**:默认 `size="middle"`;必带 `rowKey`、分页(20 条/页)、loading;金额数字列右对齐 + 等宽字体(`font-variant-numeric: tabular-nums`);状态列用 Tag/Badge;操作列 `fixed="right"`。
- **Form**:页面内 `layout="horizontal"` + `labelCol={{span: 6}}`;弹窗/抽屉内 `layout="vertical"`;校验用 antd rules。
- **Modal/Drawer**:≤6 字段的短表单用 Modal(宽 520/720);长表单和详情用 Drawer(宽 600/720);禁止 Modal 嵌套 Modal。
- **详情展示**:一律 `<Descriptions bordered size="middle" column={3}>`,禁止手拼 div 键值对。
- **状态语义**(全系统统一):运行中/已通过=success;待处理/审批中=processing;警告/即将到期=warning;失败/驳回/超期=error;已关闭/草稿=default。
- **反馈**:操作结果用 message;需决策用 Modal.confirm;系统通知用 notification。失败文案必须含原因和下一步。

## 布局规则(摘要,完整版见 DESIGN.md §6)

- 全局框架:深港蓝顶栏(56px)+ 浅色侧边 Menu(220px,可折叠 80px)+ 内容区(留白 24px,顶部 Breadcrumb + 标题行)。
- 列表页 = 查询区 Card(inline Form,查询 primary/重置)+ 表格 Card(工具栏:新建左、导出右)。
- 详情页 = 页头(标题 + 状态 Tag + 操作右对齐)+ Descriptions + Tabs。
- 驾驶舱 = 4 指标卡(Statistic)+ 两列图表 + 明细表。
- 参考实现见 `examples/`,新页面布局与样板间保持一致。

## 文案规则

- 全中文简体,术语统一;按钮动词化("新建项目"而非"确定");空状态给出下一步动作;界面文案禁止感叹号和表情符号。
- 日期 `YYYY-MM-DD HH:mm`;金额两位小数 + 千分位。

## 自检清单(每次生成/修改页面后执行)

- [ ] 无硬编码色值,主题来自 cmftTheme
- [ ] 表格符合 Table 规则(rowKey/分页/对齐/状态 Tag)
- [ ] 每区块至多一个 primary 按钮
- [ ] 锚金至多一处
- [ ] 异步操作均有 loading 态
- [ ] 文案符合文案规则
