import {
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid2,
  InputLabel,
  OutlinedInput,
  Select,
  MenuItem,
  Typography,
  TextField,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

import DashboardCard from '../DashboardCard';

import { IBadgeCategory } from '@/types/badge';

const BadgeCategoryDialog = ({
  data,
  open,
  onHandleClose,
}: {
  data: IBadgeCategory | null;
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
          boxShadow: '0px 0px 1px 1px #d0d0d0',
        }}
      >
        {data ? `編輯 ${data.name} 類別` : '新增分類'}
        <IconButton onClick={onHandleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ marginTop: '1.25rem' }}>
        <Grid2 container spacing={3}>
          <Grid2 size={12}>
            <DashboardCard title="上架設定">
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
                    <Typography
                      component="span"
                      sx={{ fontSize: '0.75rem', color: 'red' }}
                    >
                      *控制顯示順序，數字越大越前
                    </Typography>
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
              </Grid2>
            </DashboardCard>
          </Grid2>
          <Grid2 size={6} sx={{ alignSelf: 'start' }}>
            <DashboardCard title="選擇徽章">
              <Grid2 container spacing={2}>
                <Grid2 size={12}>
                  <InputLabel
                    htmlFor="badge-category-search"
                    sx={{
                      color: '#000',
                      mb: '0.25rem',
                      display: 'flex',
                      gap: '0.5rem',
                    }}
                  >
                    名稱
                    <Typography
                      component="span"
                      sx={{ fontSize: '0.75rem', color: 'red' }}
                    >
                      *排除已在其他群組的徽章，不顯示
                    </Typography>
                  </InputLabel>
                  <Select
                    displayEmpty
                    id="filter-badge"
                    value=""
                    // onChange={handleChange}
                    size="small"
                    fullWidth
                  >
                    <MenuItem value="" disabled>
                      輸入搜尋項目
                    </MenuItem>
                    <MenuItem value="行為分析">行為分析</MenuItem>
                    <MenuItem value="生活達人">生活達人</MenuItem>
                  </Select>
                </Grid2>
                <Grid2 size={6}>
                  <InputLabel
                    htmlFor="badge-category-search"
                    sx={{ flexGrow: '1', color: 'black' }}
                  >
                    排序
                  </InputLabel>
                  <TextField
                    id="search-badge"
                    placeholder="排序位置"
                    size="small"
                  />
                </Grid2>
              </Grid2>
            </DashboardCard>
          </Grid2>
          <Grid2 size={6}>
            <Typography component="p">此分類已包含4個徽章</Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>名稱</TableCell>
                    <TableCell>排序</TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array(10)
                    .fill(null)
                    .map((_, index) => {
                      return (
                        <TableRow
                          sx={{
                            '&:last-child td, &:last-child th': { border: 0 },
                          }}
                          key={index}
                        >
                          <TableCell>國際咖</TableCell>
                          <TableCell>{index}</TableCell>
                          <TableCell align="right">
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                            >
                              刪除
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid2>
        </Grid2>
      </DialogContent>
      <DialogActions>
        <Grid2
          size={12}
          sx={{ display: 'flex', justifyContent: 'end', gap: '1rem' }}
        >
          <Button variant="outlined" color="error" onClick={onHandleClose}>
            取消
          </Button>
          <Button variant="contained">儲存</Button>
        </Grid2>
      </DialogActions>
    </Dialog>
  );
};

export default BadgeCategoryDialog;
