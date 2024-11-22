'use client';
import { useState } from 'react';

import {
  Box,
  Button,
  Container,
  Grid2,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  Stack,
  MenuItem,
  Pagination,
  SelectChangeEvent,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import BadgeDialog from '@/components/BadgeDialog';
import ConfirmDialog from '@/components/ConfirmDialog';
import { TableActions, TableActionsButton } from '@/components/Tables';

import { useTableAction } from '@/hooks/useTableAction';
import { ITableActionsButton } from '@/types/table';
import { IBadge } from '@/types/interface';
const actionsItem: ITableActionsButton[] = [
  {
    state: 'editor',
    name: '編輯',
    startIcon: <EditIcon />,
  },
  {
    state: 'delete',
    name: '刪除',
    startIcon: <DeleteIcon />,
  },
];

// ---------FAKE----------------------
function createData(
  name: string,
  category: string,
  condition: string,
  limited: string,
  endDate: string
) {
  return { name, category, condition, limited, endDate };
}

const rows = [
  createData(
    '國際咖',
    '行為分析',
    '閱讀100篇國際報導且不重複',
    '訂戶',
    '2024.08.12'
  ),
  createData(
    '理財腦',
    '行為分析',
    '閱讀100篇國際報導且不重複',
    '訂戶',
    '2024.08.12'
  ),
  createData(
    '教育心',
    '行為分析',
    '閱讀100篇國際報導且不重複',
    '訂戶',
    '2024.08.12'
  ),
  createData(
    '五星上將',
    '行為分析',
    '閱讀100篇國際報導且不重複',
    '訂戶',
    '2024.08.12'
  ),
];
// ---------FAKE---------------------

function BadgesPage() {
  const { anchorEl, openMenu, actionOpenHandler, actionCloseHandler } =
    useTableAction(actionsItem.length);

  const [selectedBadge, setSelectedBadge] = useState<IBadge | null>(null);

  // 徽章對話框
  const [isBadgeDialog, setIsBadgeDialog] = useState(false);
  const handleCloseBadgeDialog = () => {
    setIsBadgeDialog(false);
    setTimeout(() => {
      setSelectedBadge(null);
    }, 500);
  };

  // 確認對話框
  const [isConfirmDialog, setIsConfirmDialog] = useState(false);
  const handleCloseConfirmDialog = () => {
    setIsConfirmDialog(false);
    setTimeout(() => {
      setSelectedBadge(null);
    }, 300);
  };

  const handleOpenDialog = (state: string, badgeData: IBadge | null) => {
    setSelectedBadge(badgeData);
    if (state === 'add' || state === 'editor') {
      setIsBadgeDialog(true);
    } else if (state === 'delete') {
      setIsConfirmDialog(true);
    }
  };

  const [filter, setFilter] = useState('');
  const handleFilter = (e: SelectChangeEvent) => {
    setFilter(e.target.value);
  };
  return (
    <>
      <BadgeDialog
        open={isBadgeDialog}
        onClose={handleCloseBadgeDialog}
        badgeData={selectedBadge}
      />
      <ConfirmDialog
        open={isConfirmDialog}
        onClose={handleCloseConfirmDialog}
        badgeData={selectedBadge}
      />
      <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
        <Box sx={{ my: '2.5rem' }}>
          <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
            <Grid2 size={{ xs: 12, lg: 6, xl: 4 }}>
              <InputLabel
                htmlFor="search-badge"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                搜尋
              </InputLabel>
              <Stack direction="row">
                <TextField
                  id="search-badge"
                  placeholder="請輸入徽章名稱"
                  size="small"
                  sx={{
                    width: '100%',
                    '.MuiOutlinedInput-root': {
                      borderTopRightRadius: 0,
                      borderBottomRightRadius: 0,
                    },
                  }}
                />
                <Button
                  type="button"
                  variant="contained"
                  size="small"
                  sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                >
                  尋找
                </Button>
              </Stack>
            </Grid2>
            <Grid2 sx={{ flexGrow: '1' }} size={{ xs: 12, lg: 6 }}>
              <InputLabel htmlFor="filter-badge" sx={{ color: 'black' }}>
                篩選
              </InputLabel>
              <Stack direction="row">
                <Select
                  displayEmpty
                  id="filter-badge"
                  value={filter}
                  onChange={handleFilter}
                  size="small"
                  fullWidth
                  sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                >
                  <MenuItem value="" disabled>
                    選擇一個
                  </MenuItem>
                  <MenuItem value="新手成就">新手成就</MenuItem>
                  <MenuItem value="成長">成長</MenuItem>
                  <MenuItem value="行為分析">行為分析</MenuItem>
                </Select>
                <TextField
                  id="search-badge"
                  size="small"
                  sx={{
                    width: '100%',
                    '.MuiOutlinedInput-root': {
                      borderRadius: 0,
                    },
                  }}
                />
              </Stack>
            </Grid2>
            <Grid2
              size={{ xs: 12, xl: 2 }}
              sx={{
                display: 'flex',
                justifyContent: 'end',
                alignItems: 'end',
                flexShrink: '0',
              }}
            >
              <Box sx={{ alignSelf: 'end' }}>
                <Button
                  type="button"
                  variant="contained"
                  onClick={() => handleOpenDialog('add', null)}
                >
                  <AddIcon />
                  新增徽章
                </Button>
              </Box>
            </Grid2>
          </Grid2>
        </Box>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 500 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="center">名稱</TableCell>
                <TableCell align="center">分類</TableCell>
                <TableCell align="center">獲得條件</TableCell>
                <TableCell align="center">限定身分</TableCell>
                <TableCell align="center">有效期限</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell component="th" scope="row" align="center">
                    {row.name}
                  </TableCell>
                  <TableCell align="center">{row.category}</TableCell>
                  <TableCell align="center">{row.condition}</TableCell>
                  <TableCell align="center">{row.limited}</TableCell>
                  <TableCell align="center">{row.endDate}</TableCell>
                  <TableCell align="center">
                    <TableActions
                      index={index}
                      anchorEl={anchorEl[index]}
                      openMenu={openMenu[index]}
                      onHandleClick={(e) => actionOpenHandler(e, index)}
                      onHandleClose={() => actionCloseHandler(index)}
                    >
                      {actionsItem.map((item) => (
                        <TableActionsButton
                          key={item.state}
                          onHandleClose={() => actionCloseHandler(index)}
                          onHandleDialog={() =>
                            handleOpenDialog(item.state, row)
                          }
                          buttonIcon={item.startIcon}
                        >
                          {item.name}
                        </TableActionsButton>
                      ))}
                    </TableActions>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Stack
          direction="row"
          justifyContent="center"
          spacing={2}
          sx={{ mt: '1.5rem' }}
        >
          <Pagination count={10} />
        </Stack>
      </Container>
    </>
  );
}

export default BadgesPage;
