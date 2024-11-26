import Link from 'next/link';
import {
  Container,
  Box,
  Grid2,
  InputLabel,
  Stack,
  Select,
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
    account: '7fc9595d',
    email: 'traviel6774@gmail.com',
    readRecord: 63,
    track: 0,
    subscribe: 3,
    comment: 3,
  },
  {
    account: '37d21368',
    email: '7fc9595d@noauth.udn.com',
    readRecord: 50,
    track: 2,
    subscribe: 2,
    comment: 2,
  },
  {
    account: 'p_0910666889mibbhhb2',
    email: 'renlaihwang@gmail.com',
    readRecord: 20,
    track: 3,
    subscribe: 1,
    comment: 1,
  },
  {
    account: 'abef1314',
    email: 'dory@ocard.co',
    readRecord: 63,
    track: 1,
    subscribe: 8,
    comment: 8,
  },
];

export default function UserBehaviorPage() {
  return (
    <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
      <Box sx={{ my: '2.5rem' }}>
        <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
          <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
            <InputLabel
              htmlFor="badge-category-search"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              時間
            </InputLabel>
            <Stack direction="row">
              <Select
                displayEmpty
                id="filter-badge"
                value=""
                // onChange={handleChange}
                size="small"
                fullWidth
                sx={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
              >
                <MenuItem value="" disabled>
                  輸入搜尋項目
                </MenuItem>
                <MenuItem value="email">email</MenuItem>
                {/* {Object.keys(BadgeCategorySearch)
                  .filter((item) => isNaN(Number(item)))
                  .map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))} */}
              </Select>
              <TextField
                id="search-badge"
                // placeholder={age ? `請輸入查詢${age}` : '請選擇分類項目'}
                size="small"
                sx={{
                  width: '100%',
                  '.MuiOutlinedInput-root': {
                    borderTopLeftRadius: 0,
                    borderBottomLeftRadius: 0,
                  },
                }}
                // disabled={!age}
              />
            </Stack>
          </Grid2>
          <Grid2 size={{ xs: 12, lg: 6, xl: 3 }}>
            <InputLabel
              htmlFor="badge-category-search"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              篩選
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
              <MenuItem value="comment">留言</MenuItem>
              <MenuItem value="readRecord">閱讀紀錄</MenuItem>
              <MenuItem value="share">分享</MenuItem>
              <MenuItem value="share">追蹤</MenuItem>
              <MenuItem value="share">訂閱電子報</MenuItem>
            </Select>
          </Grid2>
          <Grid2 size={{ xs: 12, lg: 6, xl: 7 }}>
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
              <Button type="button" variant="contained">
                大量名單查找
              </Button>
            </Stack>
          </Grid2>
        </Grid2>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="center">帳號</TableCell>
              <TableCell align="center">信箱</TableCell>
              <TableCell align="center">閱讀紀錄</TableCell>
              <TableCell align="center">追蹤</TableCell>
              <TableCell align="center">電子報訂閱</TableCell>
              <TableCell align="center">留言</TableCell>
              <TableCell align="center"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {fakeData.map((data, index) => (
              <TableRow
                key={index}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell align="center">{data.account}</TableCell>
                <TableCell align="center">{data.email}</TableCell>
                <TableCell align="center">{data.readRecord}</TableCell>
                <TableCell align="center">{data.track}</TableCell>
                <TableCell align="center">{data.subscribe}</TableCell>
                <TableCell align="center">{data.comment}</TableCell>
                <TableCell align="center">
                  <Link href="/user-behavior/behavior-analysis">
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
