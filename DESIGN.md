# 招商金科设计系统(CMFT Design System)

> 基于 Ant Design 5.x 设计语言,叠加招商局集团品牌定制。
> 用途:Claude Design 组织级设计系统 onboarding 输入;同一份规范同步存放于代码仓库 `.claude/skills/design-system/`,确保设计稿与生产代码共用一套 token。
> 实现约定:所有界面最终以 React + antd v5 落地,本文档中的 token 与 antd ConfigProvider 一一对应。

---

## 1. 设计哲学

- **企业级 B 端优先**:服务对象是管理驾驶舱、数据看板、流程审批、知识系统(Ontology Wiki)。信息密度优先于留白美学,效率优先于装饰。
- **确定性**:同一类信息永远用同一种组件和样式表达。不允许同一系统内出现两种表格风格、两种按钮样式。
- **克制**:主色只用于"需要被点击或被注意"的地方。页面 90% 应该是中性色,招商蓝是信号,不是背景。
- **数据可信感**:金融语境下,数字、状态、时间的展示必须精确、对齐、可追溯,禁止模糊表达。

## 2. 色彩系统

### 2.1 品牌色板(海洋系,自主设计)

色彩叙事:招商局以航运起家,本色板从海洋意象取色——交互用"招商蓝",品牌面用"深港蓝",点睛用"锚金"。

| 名称 | Token | 值 | 用途 |
|---|---|---|---|
| **招商蓝** | `colorPrimary` | `#0E5FB4` | 交互主色:主按钮、链接、选中态、Tab 激活、关键图标。明度经过校准:在白底上对比度 5.9:1(AA 达标),白字置于其上同样达标 |
| **深港蓝** | 自定义 `brandDeep` | `#0B3C63` | 品牌面色:顶栏背景、登录页、报告封面等大面积品牌时刻。比交互蓝深两档,庄重但不死黑 |
| **锚金** | 自定义 `brandGold` | `#B98A2E` | 点睛色,全系统唯一暖色:驾驶舱核心指标大数字、里程碑标记、"重点关注"标识。**单屏出现不超过一处**,稀缺性即价值 |
| 悬停/按下/浅底 | `colorPrimaryHover` 等 | 自动派生 | 由 antd 算法从招商蓝种子色生成 |

主色派生规则:**不手工指定色阶**,统一由 antd v5 的 `theme.algorithm` 从 `colorPrimary` 种子色自动生成 10 级色板,保证设计端与代码端完全一致。深港蓝与锚金不参与派生,仅作为固定面色使用。

### 2.2 功能色(基于 antd 语义,降饱和定制)

antd 默认功能色偏荧光,与金融语境的沉稳感不符,统一压暗半档:

| Token | 值 | 语义 |
|---|---|---|
| `colorSuccess` | `#2E9D5C` | 成功、已完成、正常运行(海松绿,比 antd 默认更沉) |
| `colorWarning` | `#DD8A0B` | 警告、待处理、即将到期(暖琥珀,与锚金同温区但不混用) |
| `colorError` | `#D63941` | 错误、失败、超期、删除类操作(沉稳红,避免刺眼) |
| `colorInfo` | `#0E5FB4` | 信息提示(与招商蓝一致) |

### 2.3 中性色(海雾灰,本系统的签名细节)

**所有中性色带 215° 左右的冷蓝倾向,不使用纯黑纯灰**。这是整套系统最重要的隐性设计:界面 90% 的面积由这些灰构成,冷调让全局与招商蓝同温,精致感来自这里而非装饰。

| Token | 值 | 用途 |
|---|---|---|
| `colorText` | `#1C2A3A` | 一级文本(墨蓝,代替纯黑) |
| `colorTextSecondary` | `#4B5C70` | 二级文本、说明 |
| `colorTextTertiary` | `#8595A8` | 占位、辅助、时间戳 |
| `colorTextDisabled` | `#B8C2CE` | 禁用 |
| `colorBorder` | `#D5DCE4` | 组件边框 |
| `colorSplit` | `#E8EDF2` | 分割线、表格行线 |
| `colorBgLayout` | `#F3F6F9` | 页面底色(极浅海雾) |
| `colorBgContainer` | `#FFFFFF` | 卡片/容器底色 |

### 2.4 数据可视化色板(海洋系,按顺序取色)

| 顺位 | 名称 | 值 |
|---|---|---|
| 1 | 招商蓝 | `#0E5FB4` |
| 2 | 汐青 | `#12A5A5` |
| 3 | 锚金 | `#B98A2E` |
| 4 | 雾紫 | `#7A6FF0` |
| 5 | 海松绿 | `#2E9D5C` |
| 6 | 珊瑚 | `#E2654F` |
| 7 | 远峰蓝 | `#6BA8E8` |
| 8 | 暮褐 | `#9A6B4F` |

规则:单图超过 8 个系列必须改用分组或降维;同一指标跨图表颜色保持一致;红绿仅用于涨跌/正负语义,不作普通分类色;单系列图表默认用招商蓝→远峰蓝的单色渐变层次而非多色。

## 3. 字体排印

| Token | 值 |
|---|---|
| `fontFamily` | `-apple-system, "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif` |
| 数字/代码 | `"SF Mono", Consolas, monospace`(表格金额、ID、代码块必须使用等宽) |
| `fontSize`(基准) | `14px` |

字阶(B 端紧凑型):

| 角色 | 字号/行高 | 字重 |
|---|---|---|
| 页面标题 H1 | 20px / 28px | 600 |
| 区块标题 H2 | 16px / 24px | 600 |
| 卡片标题 H3 | 14px / 22px | 600 |
| 正文 | 14px / 22px | 400 |
| 辅助文字 | 12px / 20px | 400 |
| 大数字(看板指标) | 30px / 38px | 600,等宽数字 `font-variant-numeric: tabular-nums` |

规则:整套系统只允许出现以上 6 种文字规格;金额保留两位小数、千分位分隔;日期统一 `YYYY-MM-DD HH:mm`。

## 4. 间距、栅格与圆角

- **8px 基础栅格**:所有间距取 8 的倍数,组件内部细节允许 4px。常用档位:4 / 8 / 12 / 16 / 24 / 32。
- 页面内容区左右留白 24px;卡片内边距 24px(紧凑场景 16px);卡片间距 16px。
- 栅格:antd 24 列 Grid,`gutter` 默认 `[16, 16]`。
- 圆角 `borderRadius: 6px`(antd v5 默认);卡片 8px;不使用全圆角胶囊按钮。
- 阴影:仅浮层(下拉、弹窗、抽屉)使用 antd 默认 `boxShadowSecondary`,平面卡片用 1px 边框 `colorSplit` 代替阴影。

## 5. 组件规范(antd 组件名直接引用)

### Button
- 每个区块只允许一个 `type="primary"`,其余用默认/`text`/`link`。
- 危险操作用 `danger` + 二次确认(Popconfirm/Modal),禁止裸删除。
- 表格行内操作统一用 `type="link"` 按钮,2 个以内直接平铺,3 个及以上收进"更多"Dropdown。

### Table(B 端核心组件,规则最严)
- `size="middle"` 为默认密度;超过 10 列的宽表用 `size="small"`。
- 必备:`rowKey`、分页(默认 20 条/页)、loading 态、空数据用 `Empty`。
- 金额/数字列右对齐 + 等宽字体;状态列用 `Tag` 或 `Badge`,不用纯文字。
- 列头支持排序/筛选的统一加 antd 内置控件,不自造。
- 操作列固定 `fixed="right"`。

### Form
- 默认 `layout="horizontal"`,`labelCol={{span: 6}}`;抽屉/弹窗内用 `layout="vertical"`。
- 必填项依赖 antd 自动红星,校验信息用 antd `rules`,即时校验。
- 一行最多 2 个字段(搜索区除外);提交按钮组右对齐:主按钮在右,取消在左。

### 查询区模式
列表页顶部统一:`Card` 包裹 `Form`(inline),字段 3-4 个一行,右侧"查询(primary)/重置";高级筛选折叠收纳。

### Modal / Drawer
- 简单确认与短表单(≤6 字段)用 `Modal`(宽 520/720);长表单、详情查看用 `Drawer`(宽 600/720)。
- 禁止 Modal 套 Modal。

### Descriptions
详情展示一律用 `Descriptions bordered size="middle"`,3 列(窄屏 2 列),不用自拼的 div 键值对。

### Tag / Badge(状态语义固定)
- 运行中/已通过 → `success`;待处理/审批中 → `processing`(蓝);警告/即将到期 → `warning`;失败/驳回/超期 → `error`;已关闭/草稿 → `default`。
- 同一状态全系统颜色唯一,禁止一处绿色一处蓝色。

### 消息反馈
- 操作结果用 `message`(成功 2s 自动消失);需要用户决策用 `Modal.confirm`;系统级通知用 `notification` 右上角。
- 文案规则:成功说结果("已提交审批"),失败说原因和下一步("提交失败:预算编号重复,请修改后重试")。

## 6. 布局模式

### 全局框架
- 顶栏(高 56px,深港蓝底 `#0B3C63`,白色 Logo + 产品名,右侧用户头像/通知)+ 左侧 `Menu`(浅色,宽 220px,可折叠至 80px)+ 内容区。
- 内容区顶部固定 `Breadcrumb` + 页面标题行(标题左,主操作按钮右)。

### 三类标准页面
1. **列表页**:查询区 Card → 表格 Card(含工具栏:新建按钮左、列设置/导出右)。
2. **详情页**:页头(标题 + 状态 Tag + 操作按钮)→ Descriptions 基本信息 → Tabs 分组扩展信息。
3. **看板/驾驶舱**:顶部 4 个指标卡(`Statistic`,大数字 + 同比环比)→ 中部图表区(2 列栅格)→ 底部明细表。

### Ontology / Wiki 类页面
左侧树形导航(`Tree`,支持搜索)+ 右侧文档区;实体之间的关联用 `Tag` 链接跳转;编辑历史和引用关系放右侧固定信息栏(宽 280px)。

## 7. 交互与动效

- 动效一律使用 antd 内置过渡,不自定义动画;时长 ≤ 0.3s。
- 所有异步操作必须有 loading 态(按钮 loading / 表格 loading / `Skeleton`),禁止界面无反馈等待。
- 页面骨架屏用于首屏 > 1s 的加载;局部刷新用 `Spin`。
- 尊重 `prefers-reduced-motion`。

## 8. 语气与文案

- 全系统中文,简体;术语统一(如统一叫"审批"不混用"审核")。
- 按钮动词化:"新建项目""导出 Excel",不用"确定""提交"这类无信息量词(弹窗确认除外)。
- 空状态必须给出下一步动作:"暂无数据,点击右上角'新建'开始"。
- 禁止感叹号、表情符号出现在正式界面文案中。

## 9. Do / Don't

**Do**
- 永远从 antd 现有组件出发,组件不够用时先组合、再考虑自研。
- 同一信息层级使用同一规格(字号、间距、颜色)。
- 表格数字右对齐、等宽、千分位。

**Don't**
- 不使用渐变背景、玻璃拟态、霓虹发光等 C 端流行视觉。
- 不在 B 端页面使用超过 2 种主色调;不引入本规范色板(§2)之外的任何颜色;锚金单屏最多出现一处。
- 不使用图片型图标,统一 `@ant-design/icons`。
- 不为美观牺牲信息密度(管理驾驶舱单屏可见指标不少于 4 个)。

## 10. 工程映射(Claude Code handoff 用)

```tsx
// theme.ts —— 与本文档一一对应,handoff 后直接使用
import type { ThemeConfig } from 'antd';

// 品牌固定面色(不参与 antd 派生)
export const brand = {
  deep: '#0B3C63',   // 深港蓝:顶栏、品牌大面
  gold: '#B98A2E',   // 锚金:单屏唯一点睛
} as const;

export const cmftTheme: ThemeConfig = {
  token: {
    colorPrimary: '#0E5FB4',          // 招商蓝
    colorInfo: '#0E5FB4',
    colorSuccess: '#2E9D5C',
    colorWarning: '#DD8A0B',
    colorError: '#D63941',
    colorText: '#1C2A3A',
    colorTextSecondary: '#4B5C70',
    colorTextTertiary: '#8595A8',
    colorBorder: '#D5DCE4',
    colorSplit: '#E8EDF2',
    colorBgLayout: '#F3F6F9',
    borderRadius: 6,
    fontSize: 14,
    fontFamily: '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  components: {
    Layout: { headerBg: brand.deep, headerHeight: 56, siderBg: '#ffffff' },
    Table: { headerBg: '#F3F6F9' },
    Card: { paddingLG: 24 },
  },
};

// 图表色板(@ant-design/charts 全局注册,顺序见 §2.4)
export const chartPalette = [
  '#0E5FB4', '#12A5A5', '#B98A2E', '#7A6FF0',
  '#2E9D5C', '#E2654F', '#6BA8E8', '#9A6B4F',
];

// 入口:<ConfigProvider theme={cmftTheme} locale={zhCN}>
```

依赖约定:`antd@^5`、`@ant-design/icons`、`@ant-design/charts`(图表,色板见 §2.4)、`dayjs`。
禁止:修改 antd 源码、使用 `!important` 覆盖组件样式、引入第二套 UI 库。
