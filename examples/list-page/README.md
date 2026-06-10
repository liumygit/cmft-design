# 样板间:标准列表页

本页是设计系统的参考实现(教学道具,数据来自 mock,不连后端)。新建列表类页面时以本页为基准。

本页演示的规范条款:

- **DESIGN.md §5 查询区模式**:Card + inline Form,查询(primary)/重置,字段一行排布
- **DESIGN.md §5 Table**:`size="middle"`、rowKey、分页 20 条/页、loading 态、金额右对齐 + 等宽字体 + 千分位、状态列 Badge、操作列 `fixed="right"`
- **DESIGN.md §5 Button**:区块内唯一 primary;行内操作 `type="link"`;≥3 个操作收进"更多"Dropdown;删除走 Popconfirm 二次确认
- **DESIGN.md §5 状态语义**:running=success / approving=processing / expiring=warning / rejected=error / draft=default
- **DESIGN.md §6 列表页布局**:查询区 Card → 表格 Card(工具栏:新建左、导出右)
- **DESIGN.md §8 文案**:按钮动词化、日期 `YYYY-MM-DD HH:mm`、金额两位小数

主题接入方式见 `tokens/theme.ts` 顶部注释;Claude Code 行为规则见 `.claude/skills/design-system/SKILL.md`。
