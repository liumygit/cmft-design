/**
 * 样板间预览入口。
 * 默认渲染顶部带切换器,可在三类标准页面间切换(DESIGN.md §6:列表页 / 详情页 / 驾驶舱)。
 * 带 ?page=list|detail|dashboard 时只渲染该页(无切换器),用于直链与截图。
 * 各样板页自带 ConfigProvider + dsTheme。
 */
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider, Segmented } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { brand } from '../tokens/theme';
import ListPage from '../examples/list-page';
import DetailPage from '../examples/detail-page';
import DashboardPage from '../examples/dashboard';

type PageKey = 'list' | 'detail' | 'dashboard';

const pages: Record<PageKey, { label: string; comp: React.FC }> = {
  list: { label: '列表页', comp: ListPage },
  detail: { label: '详情页', comp: DetailPage },
  dashboard: { label: '驾驶舱', comp: DashboardPage },
};

const param = new URLSearchParams(window.location.search).get('page') as PageKey | null;

const App: React.FC = () => {
  const [cur, setCur] = useState<PageKey>(param && pages[param] ? param : 'list');

  // ?page=xxx:只渲染单页,无切换器(截图 / 直链用)
  if (param && pages[param]) {
    const Bare = pages[param].comp;
    return <Bare />;
  }

  const Current = pages[cur].comp;
  return (
    <>
      <ConfigProvider theme={{ token: { colorPrimary: brand.primary } }}>
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            background: brand.deep,
            padding: '8px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ color: '#fff', fontWeight: 600 }}>business-design-system · 样板间</span>
          <Segmented
            value={cur}
            onChange={(v) => setCur(v as PageKey)}
            options={(Object.keys(pages) as PageKey[]).map((k) => ({
              label: pages[k].label,
              value: k,
            }))}
          />
        </div>
      </ConfigProvider>
      <Current />
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
