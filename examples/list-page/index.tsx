/**
 * 样板间:标准列表页
 * 演示规范条款见同目录 README.md。本页为教学道具:数据全部来自 mock,不连后端。
 */
import React, { useState } from 'react';
import {
  Badge, Button, Card, ConfigProvider, Dropdown, Form, Input, Popconfirm,
  Select, Space, Table, message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DownOutlined, ExportOutlined, PlusOutlined } from '@ant-design/icons';
import zhCN from 'antd/locale/zh_CN';
import { cmftTheme } from '../../tokens/theme';
import { mockProjects, statusMeta, type ProjectRecord } from './mock';

const fmtMoney = (v: number) =>
  v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ProjectListPage: React.FC = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState<ProjectRecord[]>(mockProjects);
  const [loading, setLoading] = useState(false);

  const onSearch = () => {
    const { keyword, status } = form.getFieldsValue();
    setLoading(true);
    // 教学用:本地过滤模拟请求
    setTimeout(() => {
      setData(
        mockProjects.filter(
          (r) =>
            (!keyword || r.name.includes(keyword) || r.id.includes(keyword)) &&
            (!status || r.status === status),
        ),
      );
      setLoading(false);
    }, 300);
  };

  const onReset = () => {
    form.resetFields();
    setData(mockProjects);
  };

  const columns: ColumnsType<ProjectRecord> = [
    { title: '项目编号', dataIndex: 'id', width: 140 },
    { title: '项目名称', dataIndex: 'name' },
    { title: '责任部门', dataIndex: 'department', width: 140 },
    { title: '负责人', dataIndex: 'owner', width: 100 },
    {
      title: '预算(元)',
      dataIndex: 'budget',
      width: 140,
      align: 'right',
      // 金额:右对齐 + 等宽数字 + 千分位两位小数(DESIGN.md §3/§5)
      render: (v: number) => (
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{fmtMoney(v)}</span>
      ),
      sorter: (a, b) => a.budget - b.budget,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (s: ProjectRecord['status']) => (
        <Badge status={statusMeta[s].badge} text={statusMeta[s].text} />
      ),
      filters: Object.entries(statusMeta).map(([value, m]) => ({ value, text: m.text })),
      onFilter: (value, record) => record.status === value,
    },
    { title: '更新时间', dataIndex: 'updatedAt', width: 160 },
    {
      title: '操作',
      key: 'action',
      width: 160,
      fixed: 'right',
      render: (_, record) => (
        <Space size={0}>
          <Button type="link" size="small" onClick={() => message.info(`查看 ${record.id}`)}>
            查看
          </Button>
          <Button type="link" size="small" onClick={() => message.info(`编辑 ${record.id}`)}>
            编辑
          </Button>
          {/* ≥3 个操作收进"更多"(SKILL.md Button 规则) */}
          <Dropdown
            menu={{
              items: [
                { key: 'export', label: '导出明细' },
                {
                  key: 'delete',
                  label: (
                    <Popconfirm
                      title="删除项目"
                      description="删除后不可恢复,确认删除该项目?"
                      onConfirm={() => message.success('已删除')}
                    >
                      <span style={{ color: cmftTheme.token?.colorError }}>删除</span>
                    </Popconfirm>
                  ),
                },
              ],
            }}
          >
            <Button type="link" size="small">
              更多 <DownOutlined />
            </Button>
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <ConfigProvider theme={cmftTheme} locale={zhCN}>
      <div style={{ padding: 24, background: cmftTheme.token?.colorBgLayout, minHeight: '100vh' }}>
        {/* 查询区:Card + inline Form,查询 primary / 重置(DESIGN.md §5 查询区模式) */}
        <Card style={{ marginBottom: 16 }}>
          <Form form={form} layout="inline">
            <Form.Item name="keyword" label="关键词">
              <Input placeholder="项目名称 / 编号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="status" label="状态">
              <Select
                placeholder="全部状态"
                allowClear
                style={{ width: 160 }}
                options={Object.entries(statusMeta).map(([value, m]) => ({
                  value,
                  label: m.text,
                }))}
              />
            </Form.Item>
            <Form.Item>
              <Space>
                <Button type="primary" onClick={onSearch}>
                  查询
                </Button>
                <Button onClick={onReset}>重置</Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>

        {/* 表格区:工具栏新建左、导出右(DESIGN.md §6 列表页) */}
        <Card>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 16,
            }}
          >
            <Button type="primary" icon={<PlusOutlined />} onClick={() => message.info('打开新建抽屉')}>
              新建项目
            </Button>
            <Button icon={<ExportOutlined />} onClick={() => message.success('已开始导出')}>
              导出 Excel
            </Button>
          </div>
          <Table<ProjectRecord>
            rowKey="id"
            size="middle"
            columns={columns}
            dataSource={data}
            loading={loading}
            scroll={{ x: 1100 }}
            pagination={{ pageSize: 20, showTotal: (t) => `共 ${t} 条` }}
          />
        </Card>
      </div>
    </ConfigProvider>
  );
};

export default ProjectListPage;
