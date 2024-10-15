import LocalPoliceIcon from '@mui/icons-material/LocalPolice';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AnalyticsIcon from '@mui/icons-material/Analytics';

import { IRouteForm } from '@/types/interface';

const routeForm: IRouteForm[] = [
  {
    id: 'badges-management',
    label: '徽章管理',
    path: '/badges',
    icon: LocalPoliceIcon,
    children: [
      {
        id: 'badges-add-badge',
        label: '新增徽章',
        path: '/badges/add-badge',
      },
      {
        id: 'badges-editor-badge',
        label: '編輯徽章',
        path: '/badges/editor-badge',
      },
    ],
  },
  {
    id: 'user-management',
    label: '用戶管理',
    path: '/users',
    icon: ManageAccountsIcon,
  },
  {
    id: 'notification-alert',
    label: '通知提醒',
    path: '/notification',
    icon: NotificationsIcon,
  },
  {
    id: 'report-analysis',
    label: '報表分析',
    path: '/report',
    icon: AnalyticsIcon,
  },
];

export default routeForm;
