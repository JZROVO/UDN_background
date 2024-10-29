import Link from 'next/link';

import {
  Container,
  Grid2,
  Card,
  Typography,
  CardContent,
  InputLabel,
  OutlinedInput,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

function UserBehavior() {
  return (
    <Container maxWidth={false} sx={{ my: '1rem' }}>
      <Grid2 container spacing={4}>
        <Grid2 size={{ xl: 6 }} sx={{ width: '100%' }}>
          <Card sx={{ height: '100%', borderRadius: '0.5rem' }}>
            <Typography
              variant="h3"
              sx={{
                padding: '1rem',
                fontSize: '1.125rem',
                fontWeight: '700',
              }}
            >
              用戶行為
            </Typography>
            <CardContent>
              <Grid2 container spacing={2}>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-name">姓名</InputLabel>
                  <OutlinedInput
                    id="badge-name"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-account">帳號</InputLabel>
                  <OutlinedInput
                    id="badge-account"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-email">信箱</InputLabel>
                  <OutlinedInput
                    id="badge-email"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-phoneNumber">電話號碼</InputLabel>
                  <OutlinedInput
                    id="badge-phoneNumber"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={12}>
                  <InputLabel htmlFor="badge-identity">身分</InputLabel>
                  <OutlinedInput
                    id="badge-identity"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-registerTime">註冊時間</InputLabel>
                  <OutlinedInput
                    id="badge-registerTime"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }} sx={{ alignSelf: 'end' }}>
                  <InputLabel htmlFor="badge-loginTime">
                    最後登入時間
                  </InputLabel>
                  <OutlinedInput
                    id="badge-loginTime"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
              </Grid2>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xl: 6 }} sx={{ width: '100%' }}>
          <Card sx={{ height: '100%', borderRadius: '0.5rem' }}>
            <Typography
              variant="h3"
              sx={{
                padding: '1rem',
                fontSize: '1.125rem',
                fontWeight: '700',
              }}
            >
              獲得徽章
            </Typography>
            <CardContent>
              <TableContainer>
                <Table aria-label="spanning table">
                  <TableHead>
                    <TableRow>
                      <TableCell align="left">徽章名稱</TableCell>
                      <TableCell align="left">狀態</TableCell>
                      <TableCell align="left">獲得時間</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell align="left">新手成就</TableCell>
                      <TableCell align="left">已獲得</TableCell>
                      <TableCell align="left">獲得時間</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell align="left">新手成就</TableCell>
                      <TableCell align="left">已獲得</TableCell>
                      <TableCell align="left">獲得時間</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              {/* <Grid2 container spacing={2}>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-name">姓名</InputLabel>
                  <OutlinedInput
                    id="badge-name"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-account">帳號</InputLabel>
                  <OutlinedInput
                    id="badge-account"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-email">信箱</InputLabel>
                  <OutlinedInput
                    id="badge-email"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-phoneNumber">電話號碼</InputLabel>
                  <OutlinedInput
                    id="badge-phoneNumber"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={12}>
                  <InputLabel htmlFor="badge-identity">身分</InputLabel>
                  <OutlinedInput
                    id="badge-identity"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-registerTime">註冊時間</InputLabel>
                  <OutlinedInput
                    id="badge-registerTime"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }} sx={{ alignSelf: 'end' }}>
                  <InputLabel htmlFor="badge-loginTime">最後登入時間</InputLabel>
                  <OutlinedInput
                    id="badge-loginTime"
                    fullWidth
                    disabled
                    value="待輸入"
                  />
                </Grid2>
              </Grid2> */}
            </CardContent>
          </Card>
        </Grid2>
        {/* <Grid2 size={12}>
          <Card sx={{ height: '100%' }}>
            <Typography
              variant="h3"
              sx={{
                padding: '1rem',
                fontSize: '1.125rem',
                backgroundColor: '#1F242A',
                color: '#fff',
              }}
            >
              上傳圖片
            </Typography>
            <CardContent>
              <Grid2 container spacing={2}>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <InputLabel htmlFor="badge-done-image">完成獲得</InputLabel>
                  <Box sx={{ display: 'inline-block' }}>
                    <OutlinedInput
                      type="file"
                      id="badge-done-image"
                      fullWidth
                      sx={{ display: 'none' }}
                    ></OutlinedInput>
                    <InputLabel
                      htmlFor="badge-done-image"
                      sx={{
                        border: '1px solid gray',
                        borderRadius: '5px',
                        width: '100px',
                        height: '100px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      上傳圖片
                    </InputLabel>
                  </Box>
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <InputLabel htmlFor="badge-notDone-image">未獲得</InputLabel>
                  <Box sx={{ display: 'inline-block' }}>
                    <OutlinedInput
                      type="file"
                      id="badge-done-image"
                      fullWidth
                      sx={{ display: 'none' }}
                    ></OutlinedInput>
                    <InputLabel
                      htmlFor="badge-done-image"
                      sx={{
                        border: '1px solid gray',
                        borderRadius: '5px',
                        width: '100px',
                        height: '100px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      上傳圖片
                    </InputLabel>
                  </Box>
                </Grid2>
              </Grid2>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={12} container spacing={2} sx={{ justifyContent: 'end' }}>
          <Button variant="outlined" color="error">
            刪除
          </Button>
          <Button variant="contained">儲存</Button>
        </Grid2> */}
      </Grid2>
    </Container>
  );
}

export default UserBehavior;
