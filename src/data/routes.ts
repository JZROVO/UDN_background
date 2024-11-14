import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SportsGymnasticsIcon from '@mui/icons-material/SportsGymnastics';

import { IRoutes } from '@/types/interface';

const routes: IRoutes[] = [
  {
    id: 'badges-management',
    label: '徽章管理',
    path: '/badges',
    icon: LocalPoliceIcon,
    sideBarShow: true,
    children: [
      {
        id: 'badge-category',
        label: '分類管理',
        path: '/badges/badge-category',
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
    label: '報表分析',
    path: '/report',
    icon: AnalyticsIcon,
    sideBarShow: false,
  },
];

export default routes;
