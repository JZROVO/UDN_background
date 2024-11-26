'use client';
import Link from 'next/link';
import {
  Box,
  Button,
  Container,
  InputLabel,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  Stack,
  MenuItem,
  // Pagination,
} from '@mui/material';

/**
 * @description 用不到後可刪除
 */
// import { TableActions, TableActionsLink } from '@/components/Tables';

// import { useTableAction } from '@/hooks/useTableAction';

// import { ITableActionsLink } from '@/types/table';

// const actionsItem: ITableActionsLink[] = [
//   {
//     state: 'user-info',
//     name: '用戶資訊',
//     mainHref: '/users-manage/user-info?userId=',
//   },
//   {
//     state: 'user-subscription',
//     name: '訂閱電子報',
//     mainHref: '/users-manage/user-subscription?userId=',
//   },
// ];

/**
 * @description 假資料創建
 */
function createData(
  name: string,
  category: string,
  condition: string,
  limited: string,
  startDate: string
) {
  return { name, category, condition, limited, startDate };
}

/**
 * @description 假資料創建
 */
const rows = [
  createData(
    '7fc9595d',
    'traviel6774@gmail.com',
    '0912345678',
    '會員',
    '2019.12.31'
  ),
  createData('37d21368', '7fc9595d@noauth.udn.com', '', '訂戶', '2010.05.31'),
  createData(
    'p_0910666889mibbhhb2',
    'renlaihwang@gmail.com',
    '0912345678',
    '訂戶',
    '2011.02.31'
  ),
  createData(
    'abef1314',
    'dory@ocard.co',
    '091111111781',
    '團體戶',
    '2015.12.31'
  ),
];

const tableHeadList = ['帳號', '信箱', '手機', '身分', '註冊時間', ''];

export default function UsersManagePage() {
  // const { anchorEl, openMenu, actionOpenHandler, actionCloseHandler } =
  //   useTableAction(actionsItem.length);

  return (
    <Container maxWidth="xl" sx={{ my: '1rem' }}>
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        spacing={5}
        sx={{ my: '2.5rem' }}
      >
        <Box>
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
              value=""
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
              查詢
            </Button>
          </Stack>
        </Box>
      </Stack>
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
                <TableCell align="center">{row.startDate}</TableCell>
                <TableCell align="center">
                  <Link href={`/users-manage/user-info?userId=${index}`}>
                    <Button variant="outlined">查看</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
