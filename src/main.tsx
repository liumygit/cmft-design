/**
 * 样板间预览入口。
 * 当前渲染标准列表页(examples/list-page);该组件内部已自带 ConfigProvider + dsTheme。
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import ProjectListPage from '../examples/list-page';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ProjectListPage />
  </React.StrictMode>,
);
