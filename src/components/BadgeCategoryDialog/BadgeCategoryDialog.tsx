import {
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid2,
  InputLabel,
  OutlinedInput,
  Box,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

const BadgeCategoryDialog = ({
  // data,
  open,
  onHandleClose,
}: {
  // data: string;
  open: boolean;
  onHandleClose: () => void;
}) => {
  return (
    <Dialog maxWidth="lg" open={open} onClose={onHandleClose}>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#1F242A',
          color: '#fff',
        }}
      >
        新增分類
        <IconButton sx={{ color: 'white' }} onClick={onHandleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ marginTop: '1.25rem' }}>
        <Grid2 container spacing={3}>
          <Grid2 size={6}>
            <InputLabel
              htmlFor="badge-category"
              sx={{ color: '#000', mb: '0.25rem' }}
            >
              建立分類名稱
            </InputLabel>
            <OutlinedInput
              id="badge-category"
              placeholder="請輸入徽章名稱"
              size="small"
              fullWidth
            ></OutlinedInput>
          </Grid2>
          <Grid2 size={4}>
            <InputLabel
              htmlFor="badge-sort"
              sx={{
                color: '#000',
                mb: '0.25rem',
                display: 'flex',
                gap: '0.5rem',
              }}
            >
              排序
              <Box component="span" sx={{ fontSize: '0.75rem', color: 'red' }}>
                *控制顯示順序，數字越大越前
              </Box>
            </InputLabel>
            <OutlinedInput
              type="number"
              id="badge-sort"
              placeholder="請輸入數字"
              size="small"
              minRows={0}
              fullWidth
              inputProps={{ min: 0 }}
            ></OutlinedInput>
          </Grid2>
          <Grid2 size={3}>
            <InputLabel
              htmlFor="badge-sort"
              sx={{ color: '#000', mb: '0.25rem' }}
            >
              上線時間
            </InputLabel>
            <OutlinedInput
              type="datetime-local"
              id="badge-sort"
              placeholder="請輸入排順序"
              size="small"
              fullWidth
            ></OutlinedInput>
          </Grid2>
          <Grid2 size={3}>
            <InputLabel
              htmlFor="badge-sort"
              sx={{ color: '#000', mb: '0.25rem' }}
            >
              下線時間
            </InputLabel>
            <OutlinedInput
              type="datetime-local"
              id="badge-sort"
              placeholder="請輸入排順序"
              size="small"
              fullWidth
            ></OutlinedInput>
          </Grid2>
          <Grid2
            size={12}
            sx={{ display: 'flex', justifyContent: 'end', gap: '1rem' }}
          >
            <Button variant="outlined" color="error" onClick={onHandleClose}>
              取消
            </Button>
            <Button variant="contained">儲存</Button>
          </Grid2>
        </Grid2>
      </DialogContent>

      {/* <Grid2 size={6}>
            <DashboardCard title="選擇徽章"></DashboardCard>
          </Grid2>
          <Grid2 size={6}></Grid2> */}

      {/* <DialogTitle>Set backup account</DialogTitle>
      <DialogContent>
      </DialogContent> */}
    </Dialog>
  );
};

export default BadgeCategoryDialog;
