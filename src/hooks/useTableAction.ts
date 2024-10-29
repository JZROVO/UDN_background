import { useState, MouseEvent } from 'react';

export const useTableAction = (itemLength: number) => {
  const [anchorEl, setAnchorEl] = useState<(null | HTMLElement)[]>(
    Array(itemLength).fill(null)
  );
  const [openMenu, setOpenMenu] = useState<boolean[]>(
    Array(itemLength).fill(false)
  );
  const actionOpenHandler = (
    event: MouseEvent<HTMLButtonElement>,
    index: number
  ) => {
    const newAnchorEl = [...anchorEl];
    newAnchorEl[index] = event.currentTarget;
    setAnchorEl(newAnchorEl);
    const newOpenMenu = [...openMenu];
    newOpenMenu[index] = true;
    setOpenMenu(newOpenMenu);
  };

  const actionCloseHandler = (index: number) => {
    const newAnchorEl = [...anchorEl];
    newAnchorEl[index] = null;
    setAnchorEl(newAnchorEl);
    const newOpenMenu = [...openMenu];
    newOpenMenu[index] = false;
    setOpenMenu(newOpenMenu);
  };

  return { anchorEl, openMenu, actionOpenHandler, actionCloseHandler };
};
