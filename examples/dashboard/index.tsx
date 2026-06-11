/**
 * 样板间:管理驾驶舱
 * 布局遵循 DESIGN.md §6:顶部 4 指标卡(Statistic,大数字 + 同比)→ 中部两列图表 → 底部明细表。
 * 配色遵循 §2:单系列图表用招商蓝同色系;锚金(brand.gold)仅用于唯一核心指标。
 * 本页为教学道具:数据全部来自 mock,不连后端。
 */
import React from 'react';
import { Badge, Card, Col, ConfigProvider, Row, Statistic, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { Column, Line } from '@ant-design/charts';
import zhCN from 'antd/locale/zh_CN';
import { brand, dsTheme } from '../../tokens/theme';
import { statusMeta, type ProjectRecord } from '../list-page/mock';
import { deptBudget, metrics, monthlyTrend, recentProjects } from './mock';

const fmtMoney = (v: number) =>
  v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const mono: React.CSSProperties = { fontVariantNumeric: 'tabular-nums' };

const DashboardPage: React.FC = () => {
  const columns: ColumnsType<ProjectRecord> = [
    { title: '项目编号', dataIndex: 'id', width: 140, render: (v) => <span style={mono}>{v}</span> },
    { title: '项目名称', dataIndex: 'name' },
    { title: '责任部门', dataIndex: 'department', width: 140 },
    {
      title: '预算(元)',
      dataIndex: 'budget',
      width: 150,
      align: 'right',
      render: (v: number) => <span style={mono}>{fmtMoney(v)}</span>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 110,
      render: (s: ProjectRecord['status']) => (
        <Badge status={statusMeta[s].badge} text={statusMeta[s].text} />
      ),
    },
    { title: '更新时间', dataIndex: 'updatedAt', width: 160, render: (v) => <span style={mono}>{v}</span> },
  ];

  return (
    <ConfigProvider theme={dsTheme} locale={zhCN}>
      <div style={{ padding: 24, background: dsTheme.token?.colorBgLayout, minHeight: '100vh' }}>
        {/* 顶部 4 指标卡。核心指标(总预算)用锚金强调,全屏唯一(DESIGN.md §2/§6)*/}
        <Row gutter={[16, 16]}>
          {metrics.map((m) => {
            const up = m.delta >= 0;
            return (
              <Col xs={24} sm={12} xl={6} key={m.key}>
                <Card>
                  <Statistic
                    title={m.title}
                    value={m.value}
                    precision={m.precision}
                    suffix={m.suffix}
                    valueStyle={{
                      fontSize: 30,
                      lineHeight: '38px',
                      fontWeight: 600,
                      fontVariantNumeric: 'tabular-nums',
                      color: m.highlight ? brand.gold : dsTheme.token?.colorText,
                    }}
                  />
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      color: up ? dsTheme.token?.colorSuccess : dsTheme.token?.colorError,
                    }}
                  >
                    {up ? <ArrowUpOutlined /> : <ArrowDownOutlined />}{' '}
                    <span style={mono}>{Math.abs(m.delta).toFixed(1)}%</span>
                    <span style={{ color: dsTheme.token?.colorTextTertiary }}> 同比</span>
                  </div>
                </Card>
              </Col>
            );
          })}
        </Row>

        {/* 中部:两列图表(DESIGN.md §6)。单系列均用招商蓝同色系(§2.4)*/}
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col xs={24} xl={12}>
            <Card title="各部门预算分布(万元)">
              <Column
                data={deptBudget}
                xField="dept"
                yField="budget"
                height={280}
                autoFit
                axis={{ y: { labelFormatter: (v: number) => `${v}` } }}
                style={{ fill: brand.primary, maxWidth: 36 }}
              />
            </Card>
          </Col>
          <Col xs={24} xl={12}>
            <Card title="月度立项数趋势">
              <Line
                data={monthlyTrend}
                xField="month"
                yField="count"
                height={280}
                autoFit
                point={{ sizeField: 3 }}
                style={{ stroke: brand.primary, lineWidth: 2 }}
              />
            </Card>
          </Col>
        </Row>

        {/* 底部明细表(DESIGN.md §6)*/}
        <Card title="近期项目" style={{ marginTop: 16 }}>
          <Table<ProjectRecord>
            rowKey="id"
            size="middle"
            columns={columns}
            dataSource={recentProjects}
            pagination={false}
            scroll={{ x: 900 }}
          />
        </Card>
      </div>
    </ConfigProvider>
  );
};

export default DashboardPage;
