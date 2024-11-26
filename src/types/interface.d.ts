export interface IRoutes {
  id: string;
  label: string;
  path: string;
  icon: SvgIconComponent;
  sideBarShow: boolean;
  children?: Omit<IRoutes, icon | children>[];
}
