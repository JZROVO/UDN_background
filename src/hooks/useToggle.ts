'use client';
import { useState } from 'react';

type ToggleType = [boolean, () => void, () => void];

/**
 * @hooks
 * @description 切換開關 hook
 * @returns 返回陣列包含:
 * - isOpen - Boolean 值
 * - handleOpen - 切換 isOpen 為 true
 * - handleClose - 切換 isClose 為 false
 */

export default function useToggle(): ToggleType {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return [isOpen, handleOpen, handleClose];
}
