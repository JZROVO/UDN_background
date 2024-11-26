import {
  Dialog,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from '@mui/material';

import { BadgeOrCategory } from '@/types/badge';

function ConfirmDialog({
  open,
  onClose,
  data,
}: {
  open: boolean;
  onClose: () => void;
  data: BadgeOrCategory | undefined;
}) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogContent
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        是否要刪除
        <Typography
          component="span"
          variant="h5"
          style={{ color: 'red', fontWeight: 700, userSelect: 'none' }}
        >
          {data?.name}
        </Typography>
        徽章
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" onClick={onClose}>
          取消
        </Button>
        <Button variant="contained" color="error" onClick={onClose}>
          刪除
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
