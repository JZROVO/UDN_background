'use client';
import { Fragment, useState } from 'react';
import {
  Box,
  Container,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Button,
  Stack,
  Grid2,
  Typography,
  Paper,
  SelectChangeEvent,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import BadgeCategoryDialog from '@/components/BadgeCategoryDialog';
import { TableActions, TableActionsButton } from '@/components/Tables';

import { useTableAction } from '@/hooks/useTableAction';
import useDialog from '@/hooks/useDialog';

// import DashboardCard from '@/components/DashboardCard';

const categoryList = ['名稱', '分類'];
const tempFakeData = [
  {
    name: '國際咖',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
  {
    name: '理財腦',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
  {
    name: '教育心',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
  {
    name: '五星上將',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
  {
    name: '國際咖',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
  {
    name: '理財腦',
    category: '2025 行為分析',
    startTime: '2025.01.01',
    endTime: '2099.12.31',
  },
];

function BadgeCategory() {
  const [age, setAge] = useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  const { anchorEl, openMenu, actionOpenHandler, actionCloseHandler } =
    useTableAction(tempFakeData.length);

  const { isOpen, handleDialogOpen, handleDialogClose } = useDialog();

  return (
    <Container maxWidth="xl" sx={{ marginY: '1rem' }}>
      <Box sx={{ marginBottom: '3rem' }}>
        <InputLabel
          htmlFor="badge-category-search"
          sx={{ color: '#000', mb: '0.25rem' }}
        >
          搜尋
        </InputLabel>
        <Stack direction="row">
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Select
              displayEmpty
              id="badge-category-search"
              size="small"
              value={age}
              onChange={handleChange}
              placeholder="what's your favorite car?"
              sx={{
                width: '20%',
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
              }}
            >
              <MenuItem value="" disabled>
                請選擇分類項目
              </MenuItem>
              {categoryList.map((item, index) => (
                <MenuItem key={index} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
            <TextField
              size="small"
              placeholder={age ? `請輸入查詢${age}` : '請先選擇分類項目'}
              disabled={!age}
              sx={{
                '.MuiOutlinedInput-root': {
                  borderRadius: 0,
                },
              }}
            />
            <Button
              variant="contained"
              size="medium"
              sx={{
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                height: '100%',
              }}
            >
              查詢
            </Button>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleDialogOpen}
          >
            新增分類
          </Button>
        </Stack>
      </Box>
      <Paper elevation={2}>
        <Grid2 container sx={{ textAlign: 'center' }}>
          <Grid2 size={3}>
            <Typography variant="body1" sx={{ py: '1rem' }}>
              分類
            </Typography>
          </Grid2>
          <Grid2 size={3}>
            <Typography variant="body1" sx={{ py: '1rem' }}>
              名稱
            </Typography>
          </Grid2>
          <Grid2 size={2}>
            <Typography variant="body1" sx={{ py: '1rem' }}>
              上線時間
            </Typography>
          </Grid2>
          <Grid2 size={2}>
            <Typography variant="body1" sx={{ py: '1rem' }}>
              下線時間
            </Typography>
          </Grid2>
          {/* <Grid2 size={2}>
            <Typography variant="body1" sx={{ py: '1rem' }}>
              排序
            </Typography>
          </Grid2> */}
          <Grid2 size={2}></Grid2>
          {tempFakeData.map((data, index) => (
            <Fragment key={index}>
              <Grid2 size={3}>
                <Typography
                  variant="body1"
                  sx={{ py: '1rem', lineHeight: '27px' }}
                >
                  {data.category}
                </Typography>
              </Grid2>
              <Grid2 size={3}>
                <Typography variant="body1" sx={{ py: '1rem' }}>
                  {/* <IosSwitch /> */}
                  {data.name}
                </Typography>
              </Grid2>
              <Grid2 size={2}>
                <Typography
                  variant="body1"
                  sx={{ py: '1rem', lineHeight: '27px' }}
                >
                  {data.startTime}
                </Typography>
              </Grid2>
              <Grid2 size={2}>
                <Typography
                  variant="body1"
                  sx={{ py: '1rem', lineHeight: '27px' }}
                >
                  {data.endTime}
                </Typography>
              </Grid2>
              {/* <Grid2 size={2}>
                <Typography variant="body1" sx={{ py: '1rem' }}>
                  {index}
                </Typography>
              </Grid2> */}
              <Grid2
                size={2}
                sx={{
                  py: '0.5rem',
                  lineHeight: '27px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <TableActions
                  index={index}
                  openMenu={openMenu[index]}
                  anchorEl={anchorEl[index]}
                  onHandleClick={(e) => actionOpenHandler(e, index)}
                  onHandleClose={() => actionCloseHandler(index)}
                >
                  <TableActionsButton
                    buttonIcon={<EditIcon />}
                    onHandleClose={() => actionCloseHandler(index)}
                    onHandleDialog={handleDialogOpen}
                  >
                    編輯
                  </TableActionsButton>
                  <TableActionsButton
                    buttonIcon={<DeleteIcon />}
                    onHandleClose={() => actionCloseHandler(index)}
                    onHandleDialog={() => console.log('run')}
                  >
                    刪除
                  </TableActionsButton>
                </TableActions>
              </Grid2>
            </Fragment>
          ))}
        </Grid2>
      </Paper>
      <BadgeCategoryDialog open={isOpen} onHandleClose={handleDialogClose} />
      {/* <Grid2 size={12}>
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
              <Grid2 size={3}>
                <InputLabel
                  htmlFor="badge-sort"
                  sx={{ color: '#000', mb: '0.25rem', display: 'flex', gap: '0.5rem' }}
                >
                  排序
                  <Box component="span" sx={{fontSize: '0.75rem', color: 'red'}}>*控制顯示順序，數字越大越前</Box>
                </InputLabel>
                <OutlinedInput
                  id="badge-sort"
                  placeholder="請輸入排順序"
                  size="small"
                  fullWidth
                ></OutlinedInput>
              </Grid2>
              <Grid2 size={6}>
                <Stack direction="row" spacing={3}>
                  <Box component="div" sx={{ width: '50%' }}>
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
                  </Box>
                  <Box component="div" sx={{ width: '50%' }}>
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
                  </Box>
                </Stack>
              </Grid2>
            </Grid2>
          </DashboardCard>
        </Grid2>
        <Grid2 size={6}>
          <DashboardCard title="選擇徽章"></DashboardCard>
        </Grid2>
        <Grid2 size={6}></Grid2> */}
    </Container>
  );
}

export default BadgeCategory;
