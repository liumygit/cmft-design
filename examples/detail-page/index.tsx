/**
 * 样板间:标准详情页
 * 布局遵循 DESIGN.md §6:页头(标题 + 状态 Tag + 操作按钮)→ Descriptions 基本信息 → Tabs 分组扩展信息。
 * 本页为教学道具:数据全部来自 mock,不连后端。
 */
import React from 'react';
import {
  Breadcrumb, Button, Card, ConfigProvider, Descriptions, Dropdown, Space,
  Steps, Table, Tabs, Tag, Timeline, message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DownOutlined, EditOutlined, ExportOutlined } from '@ant-design/icons';
import zhCN from 'antd/locale/zh_CN';
import { dsTheme } from '../../tokens/theme';
import type { ProjectStatus } from '../list-page/mock';
import {
  approvalCurrent, approvalSteps, budgetItems, changeHistory, mockDetail,
  type BudgetItem,
} from './mock';

const fmtMoney = (v: number) =>
  v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// 状态 → Tag 预设色,语义固定(DESIGN.md §5 状态语义)
const tagMeta: Record<ProjectStatus, { text: string; color: string }> = {
  running: { text: '运行中', color: 'success' },
  approving: { text: '审批中', color: 'processing' },
  expiring: { text: '即将到期', color: 'warning' },
  rejected: { text: '已驳回', color: 'error' },
  draft: { text: '草稿', color: 'default' },
};

const mono: React.CSSProperties = { fontVariantNumeric: 'tabular-nums' };

const DetailPage: React.FC = () => {
  const d = mockDetail;

  const budgetColumns: ColumnsType<BudgetItem> = [
    { title: '预算子项', dataIndex: 'item' },
    { title: '类别', dataIndex: 'category', width: 120 },
    {
      title: '金额(元)',
      dataIndex: 'amount',
      width: 160,
      align: 'right',
      render: (v: number) => <span style={mono}>{fmtMoney(v)}</span>,
    },
  ];

  const tabs = [
    {
      key: 'approval',
      label: '审批流程',
      children: (
        <Steps
          direction="vertical"
          size="small"
          current={approvalCurrent}
          items={approvalSteps.map((s) => ({ title: s.title, description: s.desc }))}
        />
      ),
    },
    {
      key: 'budget',
      label: '预算明细',
      children: (
        <Table<BudgetItem>
          rowKey="key"
          size="middle"
          pagination={false}
          columns={budgetColumns}
          dataSource={budgetItems}
          summary={(rows) => {
            const total = rows.reduce((s, r) => s + r.amount, 0);
            return (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={2}>
                  合计
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right">
                  <span style={{ ...mono, fontWeight: 600 }}>{fmtMoney(total)}</span>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            );
          }}
        />
      ),
    },
    {
      key: 'history',
      label: '变更历史',
      children: (
        <Timeline
          items={changeHistory.map((h) => ({
            children: (
              <Space direction="vertical" size={0}>
                <span>{h.text}</span>
                <span style={{ ...mono, color: dsTheme.token?.colorTextTertiary, fontSize: 12 }}>
                  {h.time}
                </span>
              </Space>
            ),
          }))}
        />
      ),
    },
  ];

  return (
    <ConfigProvider theme={dsTheme} locale={zhCN}>
      <div style={{ padding: 24, background: dsTheme.token?.colorBgLayout, minHeight: '100vh' }}>
        <Breadcrumb
          style={{ marginBottom: 16 }}
          items={[{ title: '项目管理' }, { title: '项目列表' }, { title: '项目详情' }]}
        />

        {/* 页头:标题 + 编号 + 状态 Tag(左);操作按钮(右),区块内唯一 primary(DESIGN.md §5/§6)*/}
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Space align="center" size={12}>
              <span style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600 }}>{d.name}</span>
              <span style={{ ...mono, color: dsTheme.token?.colorTextTertiary }}>{d.id}</span>
              <Tag color={tagMeta[d.status].color}>{tagMeta[d.status].text}</Tag>
            </Space>
            <Space>
              <Button type="primary" icon={<EditOutlined />} onClick={() => message.info('打开编辑抽屉')}>
                编辑
              </Button>
              <Button icon={<ExportOutlined />} onClick={() => message.success('已开始导出')}>
                导出
              </Button>
              <Dropdown
                menu={{
                  items: [
                    { key: 'copy', label: '复制项目' },
                    { key: 'archive', label: '归档项目' },
                  ],
                  onClick: ({ key }) => message.info(`操作:${key}`),
                }}
              >
                <Button>
                  更多 <DownOutlined />
                </Button>
              </Dropdown>
            </Space>
          </div>
        </Card>

        {/* 基本信息:Descriptions bordered size middle column 3(DESIGN.md §5)*/}
        <Card title="基本信息" style={{ marginBottom: 16 }}>
          <Descriptions
            bordered
            size="middle"
            column={3}
            items={[
              { key: 'id', label: '项目编号', children: <span style={mono}>{d.id}</span> },
              { key: 'dept', label: '责任部门', children: d.department },
              { key: 'owner', label: '负责人', children: d.owner },
              { key: 'sponsor', label: '主管领导', children: d.sponsor },
              { key: 'priority', label: '优先级', children: d.priority },
              {
                key: 'status',
                label: '状态',
                children: <Tag color={tagMeta[d.status].color}>{tagMeta[d.status].text}</Tag>,
              },
              {
                key: 'budget',
                label: '预算(元)',
                children: <span style={mono}>{fmtMoney(d.budget)}</span>,
              },
              { key: 'created', label: '创建时间', children: <span style={mono}>{d.createdAt}</span> },
              { key: 'planned', label: '计划完成', children: <span style={mono}>{d.plannedEnd}</span> },
              { key: 'desc', label: '项目简介', span: 3, children: d.description },
            ]}
          />
        </Card>

        {/* 扩展信息:Tabs 分组(DESIGN.md §6)*/}
        <Card>
          <Tabs items={tabs} />
        </Card>
      </div>
    </ConfigProvider>
  );
};

export default DetailPage;
