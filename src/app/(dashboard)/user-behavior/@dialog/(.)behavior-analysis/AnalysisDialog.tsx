'use client';

import { useRouter } from 'next/navigation';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid2,
  IconButton,
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Stack,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import DashboardCard from '@/components/DashboardCard';

export default function AnalysisDialog() {
  const router = useRouter();

  return (
    <Dialog
      open
      fullWidth={true}
      maxWidth="xl"
      onClose={router.back}
      scroll="body"
    >
      <Box>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          用戶行為分析
          <IconButton onClick={router.back}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Grid2 container spacing={4}>
            <Grid2 size={12}>
              <Card>
                <Stack
                  component="header"
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    backgroundColor: '#1F242A',
                    color: '#fff',
                    padding: '1rem',
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: '1.125rem',
                    }}
                  >
                    閱讀紀錄
                  </Typography>
                  <Button variant="contained" color="inherit">
                    下載
                  </Button>
                </Stack>
                <CardContent>
                  <TableContainer>
                    <Table sx={{ minWidth: 500 }} aria-label="simple table">
                      <TableHead>
                        <TableRow>
                          <TableCell>日期</TableCell>
                          <TableCell>文章標題</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>9/25</TableCell>
                          <TableCell>
                            <a
                              href="https://money.udn.com/money/story/11162/8246520"
                              target="_blank"
                            >
                              特斯拉自駕計程車帶旺台鏈 協力廠緯創成大贏家
                            </a>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>9/25</TableCell>
                          <TableCell>
                            <a
                              href="https://www.figma.com/exit?url=https%3A%2F%2Fmoney.udn.com%2Fmoney%2Fstory%2F5613%2F8247497"
                              target="_blank"
                            >
                              資安防線再加1 緯創「小金雞」全景軟體10月下旬邁上櫃
                            </a>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid2>
            <Grid2 size={5}>
              <DashboardCard title="追蹤">
                <TableContainer>
                  <Table aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell>日期</TableCell>
                        <TableCell>名稱</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell>9/25</TableCell>
                        <TableCell>黑幫揭密</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>9/20</TableCell>
                        <TableCell>法律快譯通</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>2/6</TableCell>
                        <TableCell>李春</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>2/6</TableCell>
                        <TableCell>馮靜惠</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </DashboardCard>
            </Grid2>
            <Grid2 size={7}>
              <DashboardCard title="訂閱電子報">
                <TableContainer>
                  <Table aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell>電子報</TableCell>
                        <TableCell>訂閱狀態</TableCell>
                        <TableCell>訂閱日期</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell>總編News開箱</TableCell>
                        <TableCell>訂閱</TableCell>
                        <TableCell>2024/9/25 23:59</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>午間快報</TableCell>
                        <TableCell>訂閱</TableCell>
                        <TableCell>2024/9/15 23:59</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>今日晚點評</TableCell>
                        <TableCell>取消訂閱</TableCell>
                        <TableCell>2024/9/5 23:59</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </DashboardCard>
            </Grid2>
            <Grid2 size={12}>
              <Card>
                <Stack
                  component="header"
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    backgroundColor: '#1F242A',
                    color: '#fff',
                    padding: '1rem',
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: '1.125rem',
                    }}
                  >
                    留言
                  </Typography>
                  <Button variant="contained" color="inherit">
                    下載
                  </Button>
                </Stack>
                <CardContent>
                  <TableContainer>
                    <Table sx={{ minWidth: 500 }} aria-label="simple table">
                      <TableHead>
                        <TableRow>
                          <TableCell>日期</TableCell>
                          <TableCell>留言內容</TableCell>
                          <TableCell>文章標題</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>9/25</TableCell>
                          <TableCell>12315</TableCell>
                          <TableCell>
                            <a
                              href="https://money.udn.com/money/story/11162/8246520"
                              target="_blank"
                            >
                              特斯拉自駕計程車帶旺台鏈 協力廠緯創成大贏家
                            </a>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>9/25</TableCell>
                          <TableCell>12315</TableCell>
                          <TableCell>
                            <a
                              href="https://www.figma.com/exit?url=https%3A%2F%2Fmoney.udn.com%2Fmoney%2Fstory%2F5613%2F8247497"
                              target="_blank"
                            >
                              資安防線再加1 緯創「小金雞」全景軟體10月下旬邁上櫃
                            </a>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid2>
            <Grid2 size={12}>
              <Card>
                <Stack
                  component="header"
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    backgroundColor: '#1F242A',
                    color: '#fff',
                    padding: '1rem',
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: '1.125rem',
                    }}
                  >
                    收藏的報導
                  </Typography>
                  <Button variant="contained" color="inherit">
                    下載
                  </Button>
                </Stack>
                <CardContent>
                  <TableContainer>
                    <Table sx={{ minWidth: 500 }} aria-label="simple table">
                      <TableHead>
                        <TableRow>
                          <TableCell>日期</TableCell>
                          <TableCell>文章標題</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>9/25</TableCell>

                          <TableCell>
                            <a
                              href="https://money.udn.com/money/story/11162/8246520"
                              target="_blank"
                            >
                              特斯拉自駕計程車帶旺台鏈 協力廠緯創成大贏家
                            </a>
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>9/25</TableCell>

                          <TableCell>
                            <a
                              href="https://www.figma.com/exit?url=https%3A%2F%2Fmoney.udn.com%2Fmoney%2Fstory%2F5613%2F8247497"
                              target="_blank"
                            >
                              資安防線再加1 緯創「小金雞」全景軟體10月下旬邁上櫃
                            </a>
                          </TableCell>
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
          <Button onClick={router.back} variant="outlined">
            關閉
          </Button>
          <Button onClick={router.back} variant="contained">
            儲存
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
