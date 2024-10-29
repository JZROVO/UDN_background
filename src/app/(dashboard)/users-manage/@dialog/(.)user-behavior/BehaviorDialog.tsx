'use client';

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
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

import { useRouter } from 'next/navigation';

function BehaviorDialog() {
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
            用戶行為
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
                        <InputLabel htmlFor="badge-phoneNumber">
                          電話號碼
                        </InputLabel>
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
                        <InputLabel htmlFor="badge-registerTime">
                          註冊時間
                        </InputLabel>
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
            </Grid2>
          </DialogContent>
          <DialogActions>
            <Button onClick={router.back}>Close</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
}

export default BehaviorDialog;
