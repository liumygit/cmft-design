/**
 * 驾驶舱样板间 mock 数据。金额单位:元;趋势按月。
 * 字段格式遵循 DESIGN.md §3/§8。
 */
import { mockProjects, type ProjectRecord } from '../list-page/mock';

/** 顶部 4 个指标卡(Statistic):值 + 同比/环比 */
export interface Metric {
  key: string;
  title: string;
  value: number;
  suffix?: string;
  precision?: number;
  /** 同比变化百分比,正为升、负为降 */
  delta: number;
  /** 是否核心指标(全屏唯一,用锚金强调,DESIGN.md §2 锚金纪律)*/
  highlight?: boolean;
}

export const metrics: Metric[] = [
  { key: 'total', title: '在建项目总数', value: 48, suffix: '个', delta: 6.7 },
  { key: 'budget', title: '总预算(万元)', value: 12860.5, precision: 1, delta: 12.4, highlight: true },
  { key: 'approving', title: '审批中', value: 7, suffix: '个', delta: -2.1 },
  { key: 'expiring', title: '30 天内到期', value: 5, suffix: '个', delta: 25.0 },
];

/** 各部门预算分布(柱图)*/
export const deptBudget: { dept: string; budget: number }[] = [
  { dept: '科技研发部', budget: 4360 },
  { dept: '数据管理部', budget: 3120 },
  { dept: '风险管理部', budget: 1980 },
  { dept: '采购管理部', budget: 1450 },
  { dept: '综合管理部', budget: 1950 },
];

/** 月度立项数趋势(折线,单系列用招商蓝同色系)*/
export const monthlyTrend: { month: string; count: number }[] = [
  { month: '01', count: 4 },
  { month: '02', count: 6 },
  { month: '03', count: 5 },
  { month: '04', count: 9 },
  { month: '05', count: 11 },
  { month: '06', count: 13 },
];

/** 底部明细表:复用列表页项目数据 */
export const recentProjects: ProjectRecord[] = mockProjects;
