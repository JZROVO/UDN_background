import { useState } from 'react';

export default function useDialog() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleDialogOpen = () => {
    setIsOpen(true);
  };

  const handleDialogClose = () => {
    setIsOpen(false);
  };

  return { isOpen, handleDialogOpen, handleDialogClose };
}
