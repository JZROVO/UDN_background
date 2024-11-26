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
  SelectChangeEvent,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import BadgeDialog from '@/components/BadgeDialog';
import ConfirmDialog from '@/components/ConfirmDialog';
import { TableActions, TableActionsButton } from '@/components/Tables';

import { useTableAction } from '@/hooks';
import { ITableActionsButton } from '@/types/table';
import { IBadge } from '@/types/badge';
import { BadgeAddSearch } from '@/types/enum';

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

const tableHeadList = ['名稱', '分類', '獲得條件', '限定身分', '有限期限', ''];

export default function BadgeAddPage() {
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

  // 刪除對話框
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
        data={selectedBadge}
      />
      <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
        <Box sx={{ my: '2.5rem' }}>
          <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
            <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
              <InputLabel
                htmlFor="search-badge"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                搜尋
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
                    輸入搜尋項目
                  </MenuItem>
                  {Object.keys(BadgeAddSearch)
                    .filter((item) => isNaN(Number(item)))
                    .map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                </Select>
                <TextField
                  id="search-badge"
                  placeholder={filter ? `請輸入${filter}` : '請先選擇搜尋項目'}
                  size="small"
                  sx={{
                    width: '100%',
                    '.MuiOutlinedInput-root': {
                      borderRadius: 0,
                    },
                  }}
                  disabled={!filter}
                />
                <Button
                  type="button"
                  variant="contained"
                  size="small"
                  sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                >
                  查詢
                </Button>
              </Stack>
            </Grid2>
          </Grid2>
          <Grid2 size={{ xs: 12, xl: 2 }}>
            <Box sx={{ alignSelf: 'end' }}>
              <Button
                type="button"
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => handleOpenDialog('add', null)}
              >
                新增徽章
              </Button>
            </Box>
          </Grid2>
        </Box>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 500 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {tableHeadList.map((head) => (
                  <TableCell align="center" key={head}>
                    {head}
                  </TableCell>
                ))}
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
      </Container>
    </>
  );
}
