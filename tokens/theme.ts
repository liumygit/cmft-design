/**
 * 招商金科设计系统 —— antd v5 主题配置
 * 与 DESIGN.md 一一对应。改任何值必须同步修改 DESIGN.md(同一 commit)。
 * 用法:<ConfigProvider theme={cmftTheme} locale={zhCN}><App /></ConfigProvider>
 */
import type { ThemeConfig } from 'antd';

/** 品牌固定面色(不参与 antd 派生)。全公司代码禁止裸写十六进制品牌色,一律引用本对象 */
export const brand = {
  /** 招商蓝:交互主色 */
  primary: '#0E5FB4',
  /** 深港蓝:顶栏、登录页、品牌大面 */
  deep: '#0B3C63',
  /** 锚金:点睛色,单屏最多出现一处 */
  gold: '#B98A2E',
} as const;

/** 布局常量(antd token 体系之外的规范值) */
export const layout = {
  headerHeight: 56,
  siderWidth: 220,
  siderCollapsedWidth: 80,
  contentPadding: 24,
  cardGap: 16,
} as const;

export const cmftTheme: ThemeConfig = {
  token: {
    // ---- 品牌 ----
    colorPrimary: brand.primary,
    colorInfo: brand.primary,
    // ---- 功能色(降饱和定制,见 DESIGN.md §2.2)----
    colorSuccess: '#2E9D5C',
    colorWarning: '#DD8A0B',
    colorError: '#D63941',
    // ---- 海雾灰中性色体系(冷蓝倾向,见 DESIGN.md §2.3)----
    colorText: '#1C2A3A',
    colorTextSecondary: '#4B5C70',
    colorTextTertiary: '#8595A8',
    colorTextQuaternary: '#B8C2CE',
    colorBorder: '#D5DCE4',
    colorSplit: '#E8EDF2',
    colorBgLayout: '#F3F6F9',
    colorBgContainer: '#FFFFFF',
    // ---- 基础 ----
    borderRadius: 6,
    fontSize: 14,
    fontFamily:
      '-apple-system, "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif',
  },
  components: {
    Layout: {
      headerBg: brand.deep,
      headerHeight: layout.headerHeight,
      siderBg: '#FFFFFF',
    },
    Table: {
      headerBg: '#F3F6F9',
    },
    Card: {
      paddingLG: 24,
    },
  },
};

/** 数据可视化色板(海洋系,按顺序取色,见 DESIGN.md §2.4)。供 @ant-design/charts 全局注册 */
export const chartPalette = [
  '#0E5FB4', // 招商蓝
  '#12A5A5', // 汐青
  '#B98A2E', // 锚金
  '#7A6FF0', // 雾紫
  '#2E9D5C', // 海松绿
  '#E2654F', // 珊瑚
  '#6BA8E8', // 远峰蓝
  '#9A6B4F', // 暮褐
] as const;
