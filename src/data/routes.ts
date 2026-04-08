import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SportsGymnasticsIcon from '@mui/icons-material/SportsGymnastics';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { IRoutes } from '@/types/interface';

/**
 * @description 用於顯示在 Sidebar
 * @description 依照 IRoutes 的格式新增
 * @description 特殊地方:
 * - icon - 只會設定在父層
 * - sideBarShow - 看專案是否需打開，透過 True or False control
 * - children - 放子層的項目沒有 icon
 */

export default [
  {
    id: 'badges-management',
    label: '徽章管理',
    path: '/badges',
    icon: LocalPoliceIcon,
    sideBarShow: true,
    children: [
      {
        id: 'badge-add',
        label: '新增徽章',
        path: '/badges/badge-add',
        sideBarShow: true,
      },
      {
        id: 'badge-category',
        label: '分類管理',
        path: '/badges/badge-category',
        sideBarShow: true,
      },
      {
        id: 'badge-get-list',
        label: '徽章獲得列表',
        path: '/badges/badge-get-list',
        sideBarShow: true,
      },
    ],
  },
  {
    id: 'users-manage',
    label: '用戶管理',
    path: '/users-manage',
    icon: ManageAccountsIcon,
    sideBarShow: true,
    children: [
      {
        id: 'user-info',
        label: '用戶資訊',
        path: '/users-manage/user-info',
        sideBarShow: false,
      },
    ],
  },
  {
    id: 'user-behavior',
    label: '用戶行為分析',
    path: '/user-behavior',
    icon: SportsGymnasticsIcon,
    sideBarShow: true,
    children: [
      {
        id: 'behavior-analysis',
        label: '行為分析',
        path: '/user-behavior/behavior-analysis',
        sideBarShow: false,
      },
    ],
  },
  {
    id: 'notification-alert',
    label: '通知提醒',
    path: '/notification',
    icon: NotificationsIcon,
    sideBarShow: false,
  },
  {
    id: 'report-analysis',
    label: '名單生成',
    path: '/report',
    icon: AnalyticsIcon,
    sideBarShow: true,
    children: [
      {
        id: 'edm',
        label: '分群電子報',
        path: '/report/edm',
        sideBarShow: true,
      },
    ],
  },
  {
    id: 'report-record',
    label: '閱讀行為',
    path: '/reading-record',
    icon: QueryStatsIcon,
    sideBarShow: true,
  },
  {
    id: 'member-search',
    label: '查詢會員資料',
    path: '/member-search',
    icon: SearchRoundedIcon,
    sideBarShow: true,
  },
] as IRoutes[];
