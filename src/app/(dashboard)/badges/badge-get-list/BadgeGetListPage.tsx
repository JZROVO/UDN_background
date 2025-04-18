'use client';
import { useState, MouseEventHandler, useEffect } from 'react';
import {
  Container,
  Checkbox,
  Box,
  Grid2,
  InputLabel,
  Stack,
  Select,
  Menu,
  MenuItem,
  TextField,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  ListItemText,
} from '@mui/material';

import { SelectChangeEvent } from '@mui/material/Select';

import { IBadgeDataList } from '@/types/badge';

export default function BadgeGetListPage() {
  const [remitAnchorEl, setRemitAnchorEl] = useState<HTMLElement | null>(null);
  const [badgeNameList, setBadgeNameList] = useState<IBadgeDataList[]>([]);
  const [badgeNameSelect, setBadgeNameSelect] = useState<string[]>([]);

  const isOpen = Boolean(remitAnchorEl);
  const handleRemitClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    setRemitAnchorEl(event.currentTarget);
  };
  const handleRemitClose = () => {
    setRemitAnchorEl(null);
  };

  const handleBadgeNameChange = (
    event: SelectChangeEvent<typeof badgeNameSelect>
  ) => {
    const { value } = event.target;

    setBadgeNameSelect(typeof value === 'string' ? value.split(',') : value);
  };

  useEffect(() => {
    const getBadgeRecords = async () => {
      const res = await fetch('/backstage/badges/names');
      const data = await res.json();
      setBadgeNameList(data);
    };

    getBadgeRecords();
  }, []);

  return (
    <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
      <Box sx={{ my: '2.5rem' }}>
        <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
          <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
            <InputLabel
              id="badge-get-time"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              獲取時間
            </InputLabel>
            <Stack direction="row">
              <Select
                displayEmpty
                labelId="badge-get-time"
                id="badge-get-time"
                name="badge-get-time"
                size="small"
                defaultValue=""
                fullWidth
                sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
              >
                <MenuItem value="" disabled>
                  輸入搜尋項目
                </MenuItem>
              </Select>
              <TextField
                id="search-badge"
                size="small"
                sx={{
                  width: '100%',
                  '.MuiOutlinedInput-root': {
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                  },
                }}
              />
            </Stack>
          </Grid2>
        </Grid2>
        <Grid2 container spacing={5}>
          <Grid2 size={3}>
            <Box sx={{ alignSelf: 'end' }}>
              <InputLabel
                id="badge-name-select"
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexGrow: '1',
                  color: 'black',
                }}
              >
                徽章名稱選擇
                {badgeNameSelect.length > 0 && (
                  <Box
                    component="span"
                    sx={{ fontSize: '12px', color: 'gray' }}
                  >
                    已選
                    {badgeNameSelect.length}項
                  </Box>
                )}
              </InputLabel>
              <Select
                labelId="badge-name-select"
                id="badge-name-select"
                name="badgeNameSelect"
                size="small"
                displayEmpty
                fullWidth
                multiple
                onChange={handleBadgeNameChange}
                value={badgeNameSelect}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em style={{ color: 'gray' }}>請選擇...</em>;
                  }

                  return selected.join(', ');
                }}
              >
                {badgeNameList.flatMap((badge) => {
                  return badge.values.map((value) => {
                    return (
                      <MenuItem key={`badge-name-${value}`} value={value}>
                        <Checkbox checked={badgeNameSelect.includes(value)} />
                        <ListItemText primary={value} />
                      </MenuItem>
                    );
                  });
                })}
              </Select>
            </Box>
          </Grid2>
          <Grid2 size={6}>
            <InputLabel
              htmlFor="badge-category-search"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              搜尋
            </InputLabel>
            <Stack direction="row" spacing={4}>
              <Stack direction="row">
                <Select
                  displayEmpty
                  id="filter-badge"
                  size="small"
                  fullWidth
                  sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                  value=""
                >
                  <MenuItem value="">請選擇搜尋項目</MenuItem>
                  <MenuItem value="帳號">帳號</MenuItem>
                  <MenuItem value="狀態">狀態</MenuItem>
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
                <Button
                  type="button"
                  variant="contained"
                  size="small"
                  sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
                >
                  尋找
                </Button>
              </Stack>
              <Button
                type="button"
                variant="contained"
                onClick={handleRemitClick}
              >
                匯出
              </Button>
              <Menu
                id="basic-menu"
                anchorEl={remitAnchorEl}
                open={isOpen}
                onClose={handleRemitClose}
                MenuListProps={{
                  'aria-labelledby': 'basic-button',
                }}
              >
                <MenuItem onClick={handleRemitClose}>Excel</MenuItem>
                <MenuItem onClick={handleRemitClose}>CSV</MenuItem>
                <MenuItem onClick={handleRemitClose}>PDF</MenuItem>
              </Menu>
            </Stack>
          </Grid2>
        </Grid2>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>徽章</TableCell>
              <TableCell>帳號</TableCell>
              <TableCell>狀態</TableCell>
              <TableCell>獲得時間</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* {fakeData.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.badge}</TableCell>
                <TableCell>{item.account}</TableCell>
                <TableCell>{item.state}</TableCell>
                <TableCell>{item.getTime}</TableCell>
              </TableRow>
            ))} */}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
