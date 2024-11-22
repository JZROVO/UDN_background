'use client';

import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  InputLabel,
  IconButton,
  Grid2,
  Card,
  Typography,
  CardContent,
  OutlinedInput,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Stack,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import IosSwitch from '@/components/IosSwitch';

export default function UserIdModal() {
  const router = useRouter();

  return (
    <>
      <Dialog
        open
        fullWidth={true}
        maxWidth="xl"
        onClose={router.back}
        scroll="body"
      >
        <Box sx={{}}>
          <DialogTitle
            sx={{ display: 'flex', justifyContent: 'space-between' }}
          >
            您的資料
            <IconButton onClick={router.back}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <Grid2 container spacing={4} sx={{ marginTop: '1rem' }}>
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
                    用戶資料
                  </Typography>
                  <CardContent>
                    <Grid2 container spacing={2}>
                      <Grid2 size={{ xs: 12, lg: 6 }}>
                        <InputLabel
                          htmlFor="badge-name"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          姓名
                        </InputLabel>
                        <OutlinedInput
                          id="badge-name"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={{ xs: 12, lg: 6 }}>
                        <InputLabel
                          htmlFor="badge-account"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          帳號
                        </InputLabel>
                        <OutlinedInput
                          id="badge-account"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={{ xs: 12, lg: 6 }}>
                        <InputLabel
                          htmlFor="badge-email"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          信箱
                        </InputLabel>
                        <OutlinedInput
                          id="badge-email"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={{ xs: 12, lg: 6 }}>
                        <InputLabel
                          htmlFor="badge-phoneNumber"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          電話號碼
                        </InputLabel>
                        <OutlinedInput
                          id="badge-phoneNumber"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={12}>
                        <InputLabel
                          htmlFor="badge-identity"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          身分
                        </InputLabel>
                        <OutlinedInput
                          id="badge-identity"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={{ xs: 12, lg: 6 }}>
                        <InputLabel
                          htmlFor="badge-registerTime"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
                          註冊時間
                        </InputLabel>
                        <OutlinedInput
                          id="badge-registerTime"
                          fullWidth
                          disabled
                          value="待輸入"
                          size="small"
                        />
                      </Grid2>
                      <Grid2 size={{ xs: 12, lg: 6 }} sx={{ alignSelf: 'end' }}>
                        <InputLabel
                          htmlFor="badge-loginTime"
                          sx={{ color: '#000', mb: '0.25rem' }}
                        >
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
                        <Typography sx={{ fontSize: '1rem' }}>
                          不再寄送SMS
                        </Typography>
                        <IosSwitch />
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid2>
            </Grid2>
          </DialogContent>
          <DialogActions>
            <Button onClick={router.back} variant="outlined">
              關閉
            </Button>
            <Button onClick={router.back} variant="contained">
              儲存
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
}
