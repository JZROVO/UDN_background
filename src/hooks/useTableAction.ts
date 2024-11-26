'use client';
import { useState, MouseEvent } from 'react';

/**
 * @hooks
 * @description 控制Table More Action
 * @param itemLength 渲染的資料長度
 * @returns 返回物件包含：
 *  - anchorEl - 選單錨點元素陣列
 *  - openMenu - 選單開啟狀態陣列
 *  - actionOpenHandler - 開啟選單的處理函數
 *  - actionCloseHandler - 關閉選單的處理函數
 */

export default function (itemLength: number) {
  const [anchorEl, setAnchorEl] = useState<(HTMLElement | null)[]>(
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
}
