'use client';

import { useRouter } from 'next/navigation';
import {
  Button,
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
  Stack,
} from '@mui/material';

import IosSwitch from '@/components/IosSwitch';

function UserInfo() {
  const router = useRouter();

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
              用戶資料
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
                    size="small"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-account">帳號</InputLabel>
                  <OutlinedInput
                    id="badge-account"
                    fullWidth
                    disabled
                    value="待輸入"
                    size="small"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-email">信箱</InputLabel>
                  <OutlinedInput
                    id="badge-email"
                    fullWidth
                    disabled
                    value="待輸入"
                    size="small"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-phoneNumber">電話號碼</InputLabel>
                  <OutlinedInput
                    id="badge-phoneNumber"
                    fullWidth
                    disabled
                    value="待輸入"
                    size="small"
                  />
                </Grid2>
                <Grid2 size={12}>
                  <InputLabel htmlFor="badge-identity">身分</InputLabel>
                  <OutlinedInput
                    id="badge-identity"
                    fullWidth
                    disabled
                    value="待輸入"
                    size="small"
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, lg: 6 }}>
                  <InputLabel htmlFor="badge-registerTime">註冊時間</InputLabel>
                  <OutlinedInput
                    id="badge-registerTime"
                    fullWidth
                    disabled
                    value="待輸入"
                    size="small"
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
                    size="small"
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
        <Grid2 size={{ xl: 6 }} sx={{ width: '100%' }}>
          <Card
            sx={{
              height: '100%',
              borderRadius: '0.5rem',
              boxShadow: '0px 0px 0px 1px #d8d8d8',
            }}
          >
            <Typography
              variant="h3"
              sx={{
                padding: '1rem',
                fontSize: '1.125rem',
                fontWeight: '700',
              }}
            >
              進階設定
            </Typography>
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  py: '1rem',
                  fontWeight: '500',
                }}
              >
                加入黑名單
              </Typography>
              <Stack direction="column" spacing={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1}
                >
                  <Typography sx={{ fontSize: '1rem' }}>
                    不再寄送Email
                  </Typography>
                  <IosSwitch />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1}
                >
                  <Typography sx={{ fontSize: '1rem' }}>不再寄送SMS</Typography>
                  <IosSwitch />
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2
          size={12}
          sx={{ display: 'flex', justifyContent: 'end', gap: '1rem' }}
        >
          <Button onClick={router.back} variant="outlined">
            關閉
          </Button>
          <Button onClick={router.back} variant="contained">
            儲存
          </Button>
        </Grid2>
      </Grid2>
    </Container>
  );
}

export default UserInfo;
