# 样板间:管理驾驶舱

本页是设计系统的参考实现(教学道具,数据来自 mock,不连后端)。新建看板/驾驶舱类页面时以本页为基准。

![管理驾驶舱](screenshot.png)

本页演示的规范条款:

- **DESIGN.md §6 驾驶舱布局**:顶部 4 个指标卡(`Statistic`,大数字 + 同比)→ 中部两列图表(24 列栅格 `gutter=[16,16]`)→ 底部明细表
- **DESIGN.md §2 锚金纪律**:核心指标(总预算)大数字用 `brand.gold`,**全屏唯一一处暖色**;其余指标用中性墨蓝
- **DESIGN.md §2.4 图表配色**:单系列图表统一用招商蓝(`brand.primary`)同色系,不滥用多色;红绿仅用于同比涨跌箭头
- **DESIGN.md §3 大数字**:指标值 30px / 38px / 600,等宽数字 `tabular-nums`
- **DESIGN.md §10 工程映射**:图表用 `@ant-design/charts`,颜色从 `tokens/theme.ts` 的 `brand` / `chartPalette` 取,禁止硬编码十六进制

> 图表依赖 `@ant-design/charts`(已在本仓库 `package.json`)。业务项目接入时同步安装该依赖。
