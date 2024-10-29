import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Container,
  Box,
  Grid2,
  Typography,
  Card,
  CardContent,
  InputLabel,
  OutlinedInput,
  Select,
  Stack,
  MenuItem,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

import { IBadge } from '@/types/interface';
import styles from './BadgeDialog.module.scss';

export default function BadgeDialog({
  open,
  badgeData,
  onClose,
}: {
  open: boolean;
  badgeData: IBadge | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={open}
      fullWidth={true}
      maxWidth="xl"
      onClose={onClose}
      scroll="paper"
    >
      <DialogTitle
        id="alert-dialog-title"
        sx={{ boxShadow: '0px 0px 1px 1px #d0d0d0' }}
      >
        {badgeData ? `編輯 ${badgeData?.name} 徽章` : `新增徽章`}
      </DialogTitle>
      <DialogContent
        className={styles['scroll-bar']}
        sx={{ marginTop: '1rem' }}
      >
        <Container maxWidth={false} sx={{ my: '1rem' }}>
          <Grid2 container spacing={4}>
            <Grid2 size={{ xl: 6 }} sx={{ width: '100%' }}>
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
                  徽章設定
                </Typography>
                <CardContent>
                  <Grid2 container spacing={2}>
                    <Grid2 size={{ xs: 12, lg: 6 }}>
                      <InputLabel
                        htmlFor="badge-name"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        徽章名稱
                      </InputLabel>
                      <OutlinedInput
                        id="badge-name"
                        placeholder="請輸入徽章名稱"
                        size="small"
                        fullWidth
                      ></OutlinedInput>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 6 }}>
                      <InputLabel
                        id="badge-category"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        徽章類別
                      </InputLabel>
                      <Select
                        fullWidth
                        labelId="badge-category"
                        id="badge-category"
                        value={'新手成就'}
                        size="small"
                      >
                        <MenuItem disabled value={''}>
                          請選擇一個徽章類別
                        </MenuItem>
                        <MenuItem value="新手成就">新手成就</MenuItem>
                        <MenuItem value="成長">成長</MenuItem>
                        <MenuItem value="行為分析">行為分析</MenuItem>
                      </Select>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 6 }}>
                      <InputLabel
                        id="badge-condition"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        獲得條件
                      </InputLabel>
                      <Select
                        fullWidth
                        labelId="badge-condition"
                        id="badge-category"
                        value={'登入'}
                        size="small"
                      >
                        <MenuItem disabled value={''}>
                          請選擇條件
                        </MenuItem>
                        <MenuItem value="登入">登入</MenuItem>
                        <MenuItem value="">成長</MenuItem>
                        <MenuItem value="">行為分析</MenuItem>
                      </Select>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 6 }}>
                      <InputLabel
                        id="badge-quantity"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        數量
                      </InputLabel>
                      <Select
                        fullWidth
                        labelId="badge-quantity"
                        id="badge-quantity"
                        value={10}
                        size="small"
                      >
                        <MenuItem disabled value={''}>
                          請選擇條件
                        </MenuItem>
                        <MenuItem value={10}>10</MenuItem>
                        <MenuItem value="">20</MenuItem>
                        <MenuItem value="">30</MenuItem>
                      </Select>
                    </Grid2>
                    <Grid2 size={12}>
                      <InputLabel
                        id="badge-identity"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        限定身份
                      </InputLabel>
                      <Select
                        fullWidth
                        labelId="badge-identity"
                        id="badge-category"
                        value="all"
                        size="small"
                      >
                        <MenuItem disabled value={''}>
                          請選擇條件
                        </MenuItem>
                        <MenuItem value="訂戶">訂戶</MenuItem>
                        <MenuItem value="會員">會員</MenuItem>
                        <MenuItem value="all">全開放(訂戶+會員)</MenuItem>
                      </Select>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 6 }}>
                      <InputLabel
                        id="badge-identity"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        有效時間
                      </InputLabel>
                      <OutlinedInput
                        type="datetime-local"
                        id="badge-name"
                        placeholder="請輸入徽章名稱"
                        size="small"
                        fullWidth
                      ></OutlinedInput>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 6 }} sx={{ alignSelf: 'end' }}>
                      <OutlinedInput
                        type="datetime-local"
                        id="badge-name"
                        placeholder="請輸入徽章名稱"
                        size="small"
                        fullWidth
                      ></OutlinedInput>
                    </Grid2>
                  </Grid2>
                </CardContent>
              </Card>
            </Grid2>
            <Grid2 size={{ xl: 6 }} sx={{ width: '100%' }}>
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
                  數位版畫面文字
                </Typography>
                <CardContent>
                  <Grid2 container spacing={2}>
                    <Grid2 size={12}>
                      <InputLabel
                        htmlFor="badge-condition-explain"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        獲得條件說明
                      </InputLabel>
                      <OutlinedInput
                        id="badge-condition-explain"
                        placeholder="請輸入獲得條件"
                        size="small"
                        fullWidth
                        rows={2}
                        multiline
                      ></OutlinedInput>
                    </Grid2>
                    <Grid2 size={12}>
                      <InputLabel
                        htmlFor="badge-done-explain"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        達成任務說明
                      </InputLabel>
                      <OutlinedInput
                        id="badge-done-explain"
                        placeholder="請輸入達成任務說明"
                        size="small"
                        fullWidth
                        rows={2}
                        multiline
                      ></OutlinedInput>
                    </Grid2>
                    <Grid2 size={12}>
                      <InputLabel
                        htmlFor="badge-activity-explain"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        活動說明
                      </InputLabel>
                      <OutlinedInput
                        type="textarea"
                        id="badge-activity-explain"
                        placeholder="請輸入活動說明"
                        size="small"
                        fullWidth
                        rows={2}
                        multiline
                      ></OutlinedInput>
                    </Grid2>
                  </Grid2>
                </CardContent>
              </Card>
            </Grid2>
            <Grid2 size={12}>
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
                      <InputLabel
                        htmlFor="badge-done-image"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        完成獲得
                      </InputLabel>
                      <Box sx={{ display: 'inline-block' }}>
                        <OutlinedInput
                          type="file"
                          id="badge-done-image"
                          fullWidth
                          sx={{ display: 'none' }}
                        />
                        <Stack direction="row" flexWrap={'wrap'} gap={1}>
                          {Array.from(Array(4)).map((_, index) => (
                            <InputLabel
                              key={index}
                              htmlFor="badge-done-image"
                              className=""
                              sx={{
                                border: '1px solid',
                                color: 'black',
                                borderRadius: '5px',
                                width: '100px',
                                height: '100px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                flexDirection: 'column',
                                '&:hover': {
                                  cursor: 'pointer',
                                },
                              }}
                            >
                              <CloudUploadIcon />
                              上傳圖片
                            </InputLabel>
                          ))}
                        </Stack>
                      </Box>
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                      <InputLabel
                        htmlFor="badge-notDone-image"
                        sx={{ color: '#000', mb: '0.25rem' }}
                      >
                        未獲得
                      </InputLabel>
                      <Box sx={{ display: 'inline-block' }}>
                        <OutlinedInput
                          type="file"
                          id="badge-done-image"
                          fullWidth
                          sx={{ display: 'none' }}
                        ></OutlinedInput>
                        <Stack direction="row" flexWrap={'wrap'} gap={1}>
                          {Array.from(Array(4)).map((_, index) => (
                            <InputLabel
                              key={index}
                              htmlFor="badge-done-image"
                              className=""
                              sx={{
                                border: '1px solid',
                                color: 'black',
                                borderRadius: '5px',
                                width: '100px',
                                height: '100px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                flexDirection: 'column',
                                '&:hover': {
                                  cursor: 'pointer',
                                },
                              }}
                            >
                              <CloudUploadIcon />
                              上傳圖片
                            </InputLabel>
                          ))}
                        </Stack>
                      </Box>
                    </Grid2>
                  </Grid2>
                </CardContent>
              </Card>
            </Grid2>
          </Grid2>
        </Container>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" color="error" onClick={onClose}>
          取消
        </Button>
        <Button variant="contained" onClick={onClose}>
          儲存
        </Button>
      </DialogActions>
    </Dialog>
  );
}
