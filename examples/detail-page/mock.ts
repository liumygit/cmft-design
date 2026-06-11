/**
 * 详情页样板间 mock 数据。复用列表页的项目域(ProjectRecord),补充详情专属字段。
 * 字段格式遵循 DESIGN.md §3/§8:日期 YYYY-MM-DD HH:mm,金额两位小数。
 */
import type { ProjectStatus } from '../list-page/mock';

export interface ProjectDetail {
  id: string;
  name: string;
  status: ProjectStatus;
  department: string;
  owner: string;
  sponsor: string; // 主管领导
  budget: number; // 元
  priority: '高' | '中' | '低';
  createdAt: string;
  plannedEnd: string;
  description: string;
}

export const mockDetail: ProjectDetail = {
  id: 'PRJ-2026-002',
  name: '统一数据底座建设',
  status: 'approving',
  department: '数据管理部',
  owner: '陈志远',
  sponsor: '周明',
  budget: 3630000.0,
  priority: '高',
  createdAt: '2026-05-21 10:08',
  plannedEnd: '2026-12-31 18:00',
  description:
    '整合分散在各业务系统的主数据与指标口径,建设统一数据底座,支撑驾驶舱、报表与下游分析应用的一致取数。',
};

/** 审批流程(antd Steps)。current 指向进行中的节点下标 */
export const approvalSteps: { title: string; desc: string }[] = [
  { title: '发起申请', desc: '陈志远 · 2026-05-21 10:08' },
  { title: '部门初审', desc: '数据管理部 · 已通过 05-22 14:20' },
  { title: '财务复核', desc: '财务部 · 已通过 05-25 09:40' },
  { title: '分管领导审批', desc: '周明 · 审批中' },
  { title: '立项完成', desc: '待分管领导通过后生效' },
];
export const approvalCurrent = 3;

/** 预算明细(子项表格,金额右对齐 + 等宽 + 千分位) */
export interface BudgetItem {
  key: string;
  item: string;
  category: string;
  amount: number;
}
export const budgetItems: BudgetItem[] = [
  { key: '1', item: '数据集成平台采购', category: '软件', amount: 1200000.0 },
  { key: '2', item: '服务器与存储扩容', category: '硬件', amount: 980000.0 },
  { key: '3', item: '主数据治理实施服务', category: '服务', amount: 860000.0 },
  { key: '4', item: '指标口径梳理与建模', category: '服务', amount: 420000.0 },
  { key: '5', item: '项目管理与监理', category: '服务', amount: 170000.0 },
];

/** 变更历史(antd Timeline) */
export const changeHistory: { time: string; text: string }[] = [
  { time: '2026-05-25 09:40', text: '财务复核通过,预算核定为 3,630,000.00 元' },
  { time: '2026-05-23 16:12', text: '负责人由「李航」变更为「陈志远」' },
  { time: '2026-05-22 14:20', text: '部门初审通过,补充提交可行性报告' },
  { time: '2026-05-21 10:08', text: '陈志远 发起立项申请' },
];
