# 样板间:标准详情页

本页是设计系统的参考实现(教学道具,数据来自 mock,不连后端)。新建详情类页面时以本页为基准。

![标准详情页](screenshot.png)

本页演示的规范条款:

- **DESIGN.md §6 详情页布局**:页头(标题 + 编号 + 状态 Tag + 操作按钮)→ `Descriptions` 基本信息 → `Tabs` 分组扩展信息
- **DESIGN.md §5 Button**:页头区块内唯一 primary(编辑);其余操作平铺,溢出收进"更多"Dropdown
- **DESIGN.md §5 Descriptions**:`bordered size="middle" column={3}`,长文本(项目简介)`span={3}` 占整行,不手拼 div 键值对
- **DESIGN.md §5 状态语义**:approving=processing(蓝),Tag 预设色与列表页 Badge 一一对应
- **DESIGN.md §5 Table**:预算明细子表金额右对齐 + 等宽 + 千分位,带合计行
- **DESIGN.md §3/§8 文案**:日期 `YYYY-MM-DD HH:mm`、金额两位小数、术语统一

数据复用列表页的项目域(`examples/list-page/mock.ts` 的 `ProjectStatus`),保证两页状态语义一致。
