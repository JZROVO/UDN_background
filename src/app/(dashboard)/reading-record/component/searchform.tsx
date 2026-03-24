'use client';

import {
  Box,
  Grid2 as Grid,
  Select,
  MenuItem,
  FormControl,
  Button,
  TextField,
  Typography,
  Link,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Dayjs } from 'dayjs';


import Cateselect from '../catemenu';
import AddRemoveListInput from '@/components/AddRemoveListInput';

import { SelectChangeEvent } from '@mui/material/Select';





interface SearchFormProps {
  simpleMode: boolean;

  // 使用者
  udnId: string;
  setUdnId: (value: string) => void;

  // 上傳
  fileName: string;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleUpload: () => void;
  fileuploading: boolean;

  // 身分 / 平台
  identity: string;
  handleIdentityChange: (event: SelectChangeEvent<string>) => void;
  platform: string;
  handlePlatformChange: (event: SelectChangeEvent<string>) => void;

  // 時間
  starttime: Dayjs | null;
  setStartTime: (val: Dayjs | null) => void;
  endtime: Dayjs | null;
  setEndTime: (val: Dayjs | null) => void;

  // 類別
  categories: number[];
  setCategories: (vals: number[]) => void;
  subCategories: number[];
  setSubCategories: (vals: number[]) => void;

  // 文章 ID
  articleIds: string[];
  setArticleIds: (ids: string[]) => void;



    // 勾選框
    quickSelectChecked: boolean;
    setQuickSelectChecked: (val: boolean) => void;
}




export default function SearchForm({
    // 👇 全部從父層傳進來
    simpleMode,

    udnId,
    setUdnId,

    fileName,
    handleFileChange,
    handleUpload,
    fileuploading,

    identity,
    handleIdentityChange,

    platform,
    handlePlatformChange,

    starttime,
    setStartTime,
    endtime,
    setEndTime,

    categories,
    setCategories,
    subCategories,
    setSubCategories,

    articleIds,
    setArticleIds,

    quickSelectChecked,
    setQuickSelectChecked,


    }:SearchFormProps
    
)  {
    const quickSelectCategories = [121155, 121910, 121909,122862,121911,124443,121915,122364];
  
  return (
    <Grid container spacing={2} px={4} py={3}>
        {simpleMode ? (
            // ✅ 簡易模式，只顯示開始時間
            <Grid  size={{ xs: 12, md: 4 }}>
                <h2>閱讀時間範圍</h2>
                <div>當日查詢時間</div>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    value={starttime}
                    onChange={(newVal: Dayjs | null) => {
                        if (!newVal) return;
                        const start = newVal.hour(0).minute(0).second(0).millisecond(0);
                        setStartTime(start);
                    }}
                />
                </LocalizationProvider>
                <Box mb={1}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={quickSelectChecked}
                                onChange={(e) => {
                                setQuickSelectChecked(e.target.checked); // 控制勾選框狀態
                                if (e.target.checked) {
                                    setCategories(quickSelectCategories);
                                } else {
                                    setCategories([]);
                                    
                                }
                                }}
                            />
                            }
                        label="只選深度內容"
                    />
                </Box>
            </Grid>
            
            ) : (
                 // 標準模式，渲染所有搜尋條件
            <>

            <Grid
                size={{ xs: 6, md: 3 }}
                sx={{ display: 'flex', flexDirection: 'column'}}
            >
                <h2>使用者</h2>
                <div>UND ID </div>
                <TextField
                    variant="outlined"
                    value={udnId}
                    onChange={(e) => setUdnId(e.target.value)}
                    size="small"
                    />
               <div>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography
                        variant="subtitle1"
                        fontWeight={500}
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        批量ID
                      </Typography>
    
                      <Link
                        href="http://10.113.254.66:8121/templates/demo.txt"
                        underline="hover"
                        target="_blank"
                        rel="noopener"
                        sx={{
                          fontSize: 14,
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          whiteSpace: "nowrap", // 👉 連結也不換行（建議）
                        }}
                      >
                        📄 下載範例
                      </Link>
                    </Box>  
    
                    <input
                        type="file"
                        id="upload-file"
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                    />
    
                    <div style={{ marginTop: 8, marginBottom: 8 }}>
                        {fileName ? `已選擇檔案：${fileName}` : "尚未選擇檔案"}
                    </div>
    
                    <label htmlFor="upload-file">
                        <Button variant="contained" component="span">
                            選擇檔案
                        </Button>
                    </label>
                    <Button
                        variant="contained"
                        color="success"
                        style={{ marginLeft: 10 }}
                        onClick={handleUpload}
                        disabled={fileuploading}
                    >
                        {fileuploading ? "上傳中..." : "上傳到後台"}
                    </Button>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div> 閱讀時身分</div>
                    <FormControl sx={{ m: 1, minWidth: 150 }}>
                    <Select
                        labelId="identity-select-label"
                        value={identity}
                        onChange={handleIdentityChange}
                    >
                        <MenuItem value={99}>全部</MenuItem>
                        <MenuItem value={2}>訂戶</MenuItem>
                        <MenuItem value={1}>會員</MenuItem>
                    </Select>
                    </FormControl>
                </div>
                <div style={{ display: 'flex', alignItems: 'center',gap: '48px' }}>
                    <div> 平台</div>
                    <FormControl sx={{ m: 1, minWidth: 150 }}>
                    <Select
                        labelId="platform-select-label"
                        value={platform}
                        onChange={handlePlatformChange}
                    >
                        <MenuItem value={1}>全部</MenuItem>
                        <MenuItem value={2}>WEB(含手機)</MenuItem>
                        <MenuItem value={3}>APP</MenuItem>
                    </Select>
                    </FormControl>
                </div>
            </Grid>
    
            <Grid size={{ xs: 6, md: 3 }}>
              <h2>閱讀時間範圍</h2>
              <div>開始時間</div>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  value={starttime}
                  onChange={(newVal) => setStartTime(newVal)}
                />
              </LocalizationProvider>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  value={starttime}
                  onChange={(newVal) => setStartTime(newVal)}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              </LocalizationProvider>
    
              <div>結束時間</div>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  value={endtime}
                  onChange={(newVal) => setEndTime(newVal)}
                />
              </LocalizationProvider>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  value={endtime}
                  onChange={(newVal) => setEndTime(newVal)}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              </LocalizationProvider>
            </Grid>
    
            <Grid size={{ xs: 6, md: 3 }}>
              <h2>閱讀文章類別</h2>
              <div>文章類別</div>
              <Cateselect
                categories={categories}
                subCategories={subCategories}
                onCategoryChange={setCategories}
                onSubCategoryChange={setSubCategories}
              />
              <Box mb={1}>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={quickSelectChecked}
                            onChange={(e) => {
                            setQuickSelectChecked(e.target.checked); // 控制勾選框狀態
                            if (e.target.checked) {
                                setCategories(quickSelectCategories);
                            } else {
                                setCategories([]);
                                
                            }
                            }}
                        />
                        }
                    label="只選深度內容"
                />
              </Box>       
            </Grid>
    
            <Grid size={{ xs: 6, md: 3 }}>
              <h2>查詢閱讀文章</h2>
              <div>文章 ID</div>
              <AddRemoveListInput
                label="新增文章 ID"
                value={articleIds}
                onChange={(ids) => setArticleIds(ids?? [])}
              />
            </Grid>
            </>
        )}
    </Grid>
  );
}