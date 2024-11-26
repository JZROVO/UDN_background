'use client';
import { useState } from 'react';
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
  Paper,
  SelectChangeEvent,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import ConfirmDialog from '@/components/ConfirmDialog';
import BadgeCategoryDialog from '@/components/BadgeCategoryDialog';
import { TableActions, TableActionsButton } from '@/components/Tables';

import { useToggle, useTableAction } from '@/hooks';
import { IBadgeCategory } from '@/types/badge';
import { BadgeCategorySearch } from '@/types/enum';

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

export default function BadgeCategoryPage() {
  const [age, setAge] = useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  const { anchorEl, openMenu, actionOpenHandler, actionCloseHandler } =
    useTableAction(tempFakeData.length);

  const [
    addOrEditorOpen,
    addOrEditorOpenDialogOpen,
    addOrEditorOpenDialogClose,
  ] = useToggle();

  // 新增、編輯徽章分類
  const [addOrEditorData, setAddOrEditorData] = useState<IBadgeCategory | null>(
    null
  );
  const handleAddOrEditor = (data: IBadgeCategory | null, state: string) => {
    if (state === 'add') {
      setAddOrEditorData(null);
      return;
    }
    setAddOrEditorData(data);
  };

  // 刪除徽章分類
  const [deleteOpen, deleteDialogOpen, deleteDialogClose] = useToggle();
  const [deleteData, setDeleteData] = useState<IBadgeCategory | null>();
  const deleteHandler = (index: number) => {
    setDeleteData(tempFakeData[index]);
    deleteDialogOpen();
  };

  return (
    <>
      <BadgeCategoryDialog
        data={addOrEditorData}
        open={addOrEditorOpen}
        onHandleClose={addOrEditorOpenDialogClose}
      />
      <ConfirmDialog
        open={deleteOpen}
        onClose={deleteDialogClose}
        data={deleteData}
      />
      <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
        <Box sx={{ my: '2.5rem' }}>
          <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
            <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
              <InputLabel
                htmlFor="badge-category-search"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                搜尋
              </InputLabel>
              <Stack direction="row">
                <Select
                  displayEmpty
                  id="filter-badge"
                  value={age}
                  onChange={handleChange}
                  size="small"
                  fullWidth
                  sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                >
                  <MenuItem value="" disabled>
                    輸入搜尋項目
                  </MenuItem>
                  {Object.keys(BadgeCategorySearch)
                    .filter((item) => isNaN(Number(item)))
                    .map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                </Select>
                <TextField
                  id="search-badge"
                  placeholder={age ? `請輸入查詢${age}` : '請選擇分類項目'}
                  size="small"
                  sx={{
                    width: '100%',
                    '.MuiOutlinedInput-root': {
                      borderRadius: 0,
                    },
                  }}
                  disabled={!age}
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
                onClick={() => {
                  handleAddOrEditor(null, 'add');
                  addOrEditorOpenDialogOpen();
                }}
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
                <TableCell align="center">分類</TableCell>
                <TableCell align="center">名稱</TableCell>
                <TableCell align="center">上線時間</TableCell>
                <TableCell align="center">下線時間</TableCell>
                <TableCell align="center"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tempFakeData.map((row, index) => (
                <TableRow
                  key={index}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >
                  <TableCell align="center">{row.category}</TableCell>
                  <TableCell align="center">{row.name}</TableCell>
                  <TableCell align="center">{row.startTime}</TableCell>
                  <TableCell align="center">{row.endTime}</TableCell>
                  <TableCell align="center">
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
                        onHandleDialog={() => {
                          handleAddOrEditor(row, 'editor');
                          addOrEditorOpenDialogOpen();
                        }}
                      >
                        編輯
                      </TableActionsButton>
                      <TableActionsButton
                        buttonIcon={<DeleteIcon />}
                        onHandleClose={() => actionCloseHandler(index)}
                        onHandleDialog={() => deleteHandler(index)}
                      >
                        刪除
                      </TableActionsButton>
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
