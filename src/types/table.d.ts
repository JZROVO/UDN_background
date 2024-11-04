// 表格操作
export interface ITableActions {
  index: number;
  anchorEl: HTMLElement | null;
  openMenu: boolean;
  onHandleClick: (e: MouseEvent<HTMLButtonElement>) => void;
  onHandleClose: () => void;
}

interface ITableActionsItem {
  state: string;
  name: string;
}

export interface ITableActionsLink extends ITableActionsItem {
  mainHref: string;
}

export interface ITableActionsButton extends ITableActionsItem {
  startIcon: ReactNode;
  mainHref?: string;
  startIcon: SvgIconComponent;
}
