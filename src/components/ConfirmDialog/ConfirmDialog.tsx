import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Input,
  Alert,
  Button,
} from '@mui/material';

import { IBadge } from '@/types/interface';

function ConfirmDialog({
  open,
  onClose,
  badgeData,
}: {
  open: boolean;
  onClose: () => void;
  badgeData: IBadge | null;
}) {
  return (
    <Dialog fullWidth open={open} onClose={onClose}>
      <DialogTitle>
        是否要刪除{' '}
        <Typography
          component="span"
          variant="h5"
          style={{ color: 'red', fontWeight: 700, userSelect: 'none' }}
        >
          {badgeData?.name}
        </Typography>{' '}
        徽章
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="body2" color="error" sx={{ fontWeight: 500 }}>
          該徽章已達啟用時間，請再次輸入徽章名稱後刪除
        </Typography>
        <Input placeholder="請輸入徽章名稱" fullWidth />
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
