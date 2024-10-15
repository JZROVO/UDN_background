import { SvgIconComponent } from '@mui/icons-material';

export interface IRouteForm {
  id: string;
  label: string;
  path: string;
  icon: SvgIconComponent;
  children?: Omit<ISidebarNavigation, 'icon'>[];
}
