'use client';
import { useState, MouseEventHandler } from 'react';
import {
  Container,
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
} from '@mui/material';

const fakeData = [
  {
    badge: '教育達人',
    account: '7fc9595d',
    state: 1,
    getTime: '2024.03.02 23:59',
  },
  {
    badge: '教育達人',
    account: '37d21368',
    state: 0,
    getTime: '2024.03.02 23:59',
  },
  {
    badge: '國際達人',
    account: 'p_0910666889mibbhhb2',
    state: 1,
    getTime: '2024.03.02 23:59',
  },
  {
    badge: '財經達人',
    account: 'abef1314',
    state: 1,
    getTime: '2024.03.02 23:59',
  },
  {
    badge: '新手成就',
    account: 'G_0910666889mibbhhb2',
    state: 0,
    getTime: '2024.03.02 23:59',
  },
  {
    badge: '教育達人',
    account: '37d21368',
    state: 0,
    getTime: '2024.03.02 23:59',
  },
];

export default function BadgeGetListPage() {
  const [remitAnchorEl, setRemitAnchorEl] = useState<HTMLElement | null>(null);
  const isOpen = Boolean(remitAnchorEl);
  const handleRemitClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    setRemitAnchorEl(event.currentTarget);
  };
  const handleRemitClose = () => {
    setRemitAnchorEl(null);
  };

  return (
    <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
      <Box sx={{ my: '2.5rem' }}>
        <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
          <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
            <InputLabel
              htmlFor="badge-category-search"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              獲取時間
            </InputLabel>
            <Stack direction="row">
              <Select
                displayEmpty
                id="filter-badge"
                size="small"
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
          <Grid2 size={2}>
            <Box sx={{ alignSelf: 'end' }}>
              <InputLabel
                htmlFor="badge-category-search"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                徽章
              </InputLabel>
              <Select
                displayEmpty
                id="filter-badge"
                size="small"
                value="全部"
                fullWidth
              >
                <MenuItem value="全部">全部</MenuItem>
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
            {fakeData.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.badge}</TableCell>
                <TableCell>{item.account}</TableCell>
                <TableCell>{item.state}</TableCell>
                <TableCell>{item.getTime}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
