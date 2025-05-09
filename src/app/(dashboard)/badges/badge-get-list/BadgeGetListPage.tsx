'use client';
import { useState, useEffect, ChangeEvent, Profiler } from 'react';
import {
  Container,
  Checkbox,
  Box,
  Grid2,
  InputLabel,
  Stack,
  Select,
  MenuItem,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Paper,
  ListItemText,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';

import { SelectChangeEvent } from '@mui/material/Select';

import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import { IApiBadgeDataList, IApiBadgeRecord } from '@/types/badge';
import dayjs, { Dayjs } from 'dayjs';

export default function BadgeGetListPage() {
  const [badgeNameList, setBadgeNameList] = useState<IApiBadgeDataList[]>([]);
  const [badgeNameSelect, setBadgeNameSelect] = useState<string[]>([]);

  const handleBadgeNameChange = (
    event: SelectChangeEvent<typeof badgeNameSelect>
  ) => {
    const { value } = event.target;

    setBadgeNameSelect(typeof value === 'string' ? value.split(',') : value);
  };

  // 時間處理
  const [startDate, setStartDate] = useState<Dayjs | undefined>();
  const [endDate, setEndDate] = useState<Dayjs | undefined>();
  const [dateRange, setDateRange] = useState<Dayjs | undefined>();
  const handleDateChange = (state: string, selectDate: Dayjs | undefined) => {
    console.log(selectDate);
    if (state === 'start') {
      setStartDate(selectDate);
    } else if (state === 'end') {
      setEndDate(selectDate);
    }
  };

  useEffect(() => {
    setDateRange(dayjs(startDate).add(3, 'month'));
  }, [startDate]);

  // Get Radio Controller
  const [badgeStatusRadio, setBadgeStatusRadio] = useState<string>('');
  const handleBadgeStatus = (e: ChangeEvent<HTMLInputElement>) => {
    setBadgeStatusRadio(e.target.value);
  };

  // Get Badge Records Data List
  const [userDataList, getUserDataList] = useState<IApiBadgeRecord[]>([]);
  const getBadgeRecords = async () => {
    const startDateYYYYMMDDFormat = dayjs(startDate).format('YYYY-MM-DD');
    const endDateYYYYMMDDFormat = dayjs(endDate).format('YYYY-MM-DD');
    const badgeNameString = badgeNameSelect
      .map((name) => `badgename=${name}`)
      .join('&');

    const res = await fetch(
      `/api/proxy/badges/records?startdate=${startDateYYYYMMDDFormat}&enddate=${endDateYYYYMMDDFormat}&${badgeNameString}&badgestatus=${badgeStatusRadio}`
    );
    const data = await res.json();
    getUserDataList(data.records);
  };

  useEffect(() => {
    const getBadgeRecords = async () => {
      const res = await fetch('/backstage/badges/names');
      const data = await res.json();
      setBadgeNameList(data);
    };

    getBadgeRecords();
  }, []);

  return (
    <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
      <Box sx={{ my: '2.5rem' }}>
        <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
          <Grid2 size={{ xs: 12, lg: 6, xl: 6 }}>
            <Stack direction="row">
              <Grid2 size={{ xl: 6 }}>
                <InputLabel
                  id="badge-get-time"
                  sx={{ flexGrow: '1', color: 'black' }}
                >
                  開始時間
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DemoContainer components={['DatePicker']}>
                    <DatePicker
                      maxDate={dayjs()}
                      slotProps={{ textField: { size: 'small' } }}
                      onChange={(e) => handleDateChange('start', e)}
                    />
                  </DemoContainer>
                </LocalizationProvider>
              </Grid2>
              <Grid2 size={{ xl: 6 }}>
                <InputLabel
                  id="badge-get-time"
                  sx={{ flexGrow: '1', color: 'black' }}
                >
                  結束時間
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DemoContainer components={['DatePicker']}>
                    <DatePicker
                      disabled={!startDate}
                      maxDate={dateRange}
                      minDate={startDate}
                      slotProps={{ textField: { size: 'small' } }}
                      onChange={(e) => handleDateChange('end', e)}
                    />
                  </DemoContainer>
                </LocalizationProvider>
              </Grid2>
            </Stack>
          </Grid2>
        </Grid2>
        <Grid2 container spacing={2}>
          <Grid2 size={3}>
            <Box sx={{ alignSelf: 'end' }}>
              <InputLabel
                id="badge-name-select"
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexGrow: '1',
                  color: 'black',
                }}
              >
                徽章選擇
                {badgeNameSelect.length > 0 && (
                  <Box
                    component="span"
                    sx={{ fontSize: '12px', color: 'gray' }}
                  >
                    已選
                    {badgeNameSelect.length}項
                  </Box>
                )}
              </InputLabel>
              <Select
                labelId="badge-name-select"
                id="badge-name-select"
                name="badgeNameSelect"
                size="small"
                displayEmpty
                fullWidth
                multiple
                onChange={handleBadgeNameChange}
                value={badgeNameSelect}
                renderValue={(selected) => {
                  if (selected.length === 0) {
                    return <em style={{ color: 'gray' }}>請選擇...</em>;
                  }

                  return selected.join(', ');
                }}
              >
                <Profiler id="badge" onRender={(e) => console.log(e)}>
                  {badgeNameList.flatMap((badge) => {
                    return badge.values.map((value) => {
                      return (
                        <MenuItem key={`badge-name-${value}`} value={value}>
                          <Checkbox checked={badgeNameSelect.includes(value)} />
                          <ListItemText primary={value} />
                        </MenuItem>
                      );
                    });
                  })}
                </Profiler>
              </Select>
            </Box>
          </Grid2>
          <Grid2 size={4}>
            <Box sx={{ alignSelf: 'end' }}>
              <FormControl>
                <FormLabel id="badgeStatus" sx={{ color: 'text.primary' }}>
                  取得狀態
                </FormLabel>
                <RadioGroup
                  row
                  name="badgeStatusRadio"
                  defaultValue=""
                  onChange={handleBadgeStatus}
                >
                  <FormControlLabel
                    value=""
                    control={<Radio />}
                    label="不指定"
                  />
                  <FormControlLabel
                    value="1"
                    control={<Radio />}
                    label="已獲得"
                  />
                  <FormControlLabel
                    value="2"
                    control={<Radio />}
                    label="未獲得"
                  />
                </RadioGroup>
              </FormControl>
            </Box>
          </Grid2>
          {/* <Grid2 size={6}>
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
              <Button
                type="button"
                variant="contained"
                onClick={handleRemitClick}
              >
                匯出
              </Button>
              <Menu
                id="basic-menu"
                anchorEl={remitAnchorEl}
                open={isOpen}
                onClose={handleRemitClose}
                MenuListProps={{
                  'aria-labelledby': 'basic-button',
                }}
              >
                <MenuItem onClick={handleRemitClose}>Excel</MenuItem>
                <MenuItem onClick={handleRemitClose}>CSV</MenuItem>
                <MenuItem onClick={handleRemitClose}>PDF</MenuItem>
              </Menu>
            </Stack>
          </Grid2> */}
          <Button
            variant="contained"
            size="large"
            sx={{ alignSelf: 'center' }}
            onClick={getBadgeRecords}
          >
            查詢
          </Button>
        </Grid2>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>徽章</TableCell>
              <TableCell>帳號</TableCell>
              <TableCell>狀態</TableCell>
              <TableCell>獲得時間</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {userDataList.length > 0 &&
              userDataList.map((data) => {
                return (
                  <TableRow key={`${data.vipId}-${data.badgeName}`}>
                    <TableCell>{data.badgeName}</TableCell>
                    <TableCell>{data.vipId}</TableCell>
                    <TableCell>{data.badgeStatus}</TableCell>
                    <TableCell>
                      {data.badgeAwardedDate &&
                        dayjs(data.badgeAwardedDate).format('YYYY-MM-DD')}
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
        {userDataList.length === 0 && (
          <Typography component="h5" align="center" sx={{ padding: '16px 0' }}>
            尚未查詢資料...
          </Typography>
        )}
      </TableContainer>
    </Container>
  );
}
