export interface IRoutes {
  id: string;
  label: string;
  path: string;
  icon: SvgIconComponent;
  sideBarShow: boolean;
  children?: Omit<ISidebarNavigation, 'icon'>[];
}

export interface IBadge {
  name: string;
  category: string;
  condition: string;
  limited: string;
  endDate: string;
}
