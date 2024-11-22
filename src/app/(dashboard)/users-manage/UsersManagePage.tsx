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
  createData('Dog', 'Dog@mail', '0988888888', '訂戶', '2024.08.12'),
  createData('Cat', 'Cat@mail', '0988888888', '訂戶', '2024.08.12'),
  createData('Fish', 'Fish@mail', '0988888888', '訂戶', '2024.08.12'),
  createData('Sheep', 'Sheep@mail', '0988888888', '訂戶', '2024.08.12'),
  createData('Kitten', 'Kitten@mail', '0988888888', '訂戶', '2024.08.12'),
];

function UsersManagePage() {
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
          <InputLabel htmlFor="search-users" sx={{ flexGrow: '1' }}>
            搜尋
          </InputLabel>
          <Stack direction="row">
            <TextField
              id="search-users"
              size="small"
              placeholder="請輸入使用者帳號"
            />
            <Button type="button" variant="contained" size="small">
              尋找
            </Button>
          </Stack>
        </Box>
        <Box sx={{ width: { lg: '40%' } }}>
          <InputLabel htmlFor="filter-users">篩選</InputLabel>
          <Stack direction="row" spacing={1}>
            <Select size="small" id="filter-users" value={''} fullWidth>
              <MenuItem value="新手成就">新手成就</MenuItem>
              <MenuItem value="成長">成長</MenuItem>
              <MenuItem value="行為分析">行為分析</MenuItem>
            </Select>
            <TextField id="search-badge" size="small" fullWidth />
          </Stack>
        </Box>
      </Stack>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="center">帳號</TableCell>
              <TableCell align="center">信箱</TableCell>
              <TableCell align="center">手機</TableCell>
              <TableCell align="center">身分</TableCell>
              <TableCell align="center">註冊時間</TableCell>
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
                <TableCell align="center">{row.startDate}</TableCell>
                <TableCell align="center">
                  <Link href={`/users-manage/user-info?userId=${index}`}>
                    <Button variant="outlined">查看</Button>
                  </Link>
                  {/* more action */}
                  {/* <TableActions
                    index={index}
                    anchorEl={anchorEl[index]}
                    openMenu={openMenu[index]}
                    onHandleClick={(e) => actionOpenHandler(e, index)}
                    onHandleClose={() => actionCloseHandler(index)}
                  >
                    {actionsItem.map((item) => (
                      <TableActionsLink
                        key={item.state}
                        {...item}
                        index={index}
                        onHandleClose={() => actionCloseHandler(index)}
                      >
                        {item.name}
                      </TableActionsLink>
                    ))}
                  </TableActions> */}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {/* 分頁 */}
      {/* <Stack
        direction="row"
        justifyContent="center"
        spacing={2}
        sx={{ mt: '1.5rem' }}
      >
        <Pagination count={10} />
      </Stack> */}
    </Container>
  );
}

export default UsersManagePage;
