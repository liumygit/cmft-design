/** 列表页样板间 mock 数据。字段格式遵循 DESIGN.md §3/§8:日期 YYYY-MM-DD HH:mm,金额两位小数 */

export type ProjectStatus = 'running' | 'approving' | 'expiring' | 'rejected' | 'draft';

export interface ProjectRecord {
  id: string;
  name: string;
  department: string;
  owner: string;
  budget: number; // 元
  status: ProjectStatus;
  updatedAt: string;
}

export const statusMeta: Record<ProjectStatus, { text: string; badge: 'success' | 'processing' | 'warning' | 'error' | 'default' }> = {
  running: { text: '运行中', badge: 'success' },
  approving: { text: '审批中', badge: 'processing' },
  expiring: { text: '即将到期', badge: 'warning' },
  rejected: { text: '已驳回', badge: 'error' },
  draft: { text: '草稿', badge: 'default' },
};

export const mockProjects: ProjectRecord[] = [
  { id: 'PRJ-2026-001', name: '智能客服平台二期', department: '科技研发部', owner: '王晓琳', budget: 1880000.0, status: 'running', updatedAt: '2026-06-08 14:32' },
  { id: 'PRJ-2026-002', name: '统一数据底座建设', department: '数据管理部', owner: '陈志远', budget: 3630000.0, status: 'approving', updatedAt: '2026-06-09 09:15' },
  { id: 'PRJ-2026-003', name: '移动办公门户升级', department: '综合管理部', owner: '李慧敏', budget: 560000.0, status: 'expiring', updatedAt: '2026-06-05 17:48' },
  { id: 'PRJ-2026-004', name: '风控模型迭代专项', department: '风险管理部', owner: '赵国栋', budget: 920000.0, status: 'running', updatedAt: '2026-06-07 11:20' },
  { id: 'PRJ-2026-005', name: '供应商管理系统重构', department: '采购管理部', owner: '周雨桐', budget: 1450000.0, status: 'rejected', updatedAt: '2026-06-03 16:05' },
  { id: 'PRJ-2026-006', name: '知识库语义检索试点', department: '科技研发部', owner: '孙浩然', budget: 380000.0, status: 'draft', updatedAt: '2026-06-09 19:42' },
];
