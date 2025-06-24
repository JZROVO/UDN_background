'use client';
import {
  useState,
  useEffect,
  ChangeEvent,
  CSSProperties,
  MouseEvent,
} from 'react';

import {
  Checkbox,
  Box,
  Grid2,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  ListItemText,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Menu,
  TextField,
} from '@mui/material';

import { SelectChangeEvent } from '@mui/material/Select';

import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import { FixedSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';

import { utils, writeFileXLSX } from 'xlsx';

import _lodash from 'lodash';

import { IApiBadgeDataList, IApiBadgeRecord } from '@/types/badge';
import dayjs, { Dayjs } from 'dayjs';
import { PickerValue } from '@mui/x-date-pickers/internals';

export default function BadgeGetListPage() {
  const [badgeNameList, setBadgeNameList] = useState<IApiBadgeDataList[]>([]);
  const [badgeNameSelect, setBadgeNameSelect] = useState<string[]>([]);

  const handleBadgeNameChange = (
    event: SelectChangeEvent<typeof badgeNameSelect>
  ) => {
    const { value } = event.target;

    setBadgeNameSelect(typeof value === 'string' ? value.split(',') : value);
  };

  // Start and End Date State Handling
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [dateRange, setDateRange] = useState<Dayjs | null>(null);
  const handleDateChange = (state: string, selectDate: PickerValue) => {
    if (state === 'start') {
      setStartDate(selectDate);
    } else if (state === 'end') {
      setEndDate(selectDate);
    }
  };

  // Limit end date to this date or three months after start date
  useEffect(() => {
    const threeMonthsDay = dayjs(startDate).add(3, 'month');
    const thisDay = dayjs();
    if (threeMonthsDay >= thisDay) {
      setDateRange(thisDay);
    } else {
      setDateRange(threeMonthsDay);
    }

    setEndDate(null);
  }, [startDate]);

  // Get Radio Controller
  const [badgeStatusRadio, setBadgeStatusRadio] = useState<string>('');
  const handleBadgeStatus = (e: ChangeEvent<HTMLInputElement>) => {
    setBadgeStatusRadio(e.target.value);
  };

  const [searchVipId, setSearchVipId] = useState<string>('');
  const handleVipId = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setSearchVipId(value);
  };

  // Get Badge Records Data List
  const [userDataList, setUserDataList] = useState<IApiBadgeRecord[]>([]);

  const getBadgeRecords = async () => {
    const startDateYYYYMMDDFormat = startDate
      ? dayjs(startDate).format('YYYY-MM-DD')
      : '';
    const endDateYYYYMMDDFormat = endDate
      ? dayjs(endDate).format('YYYY-MM-DD')
      : '';
    const badgeNameString = badgeNameSelect
      .map((name) => `badgename=${name}`)
      .join('&');
    const res = await fetch(
      `/backstage/badges/records${searchVipId && `/${searchVipId}`}?startdate=${startDateYYYYMMDDFormat}&enddate=${endDateYYYYMMDDFormat}&${badgeNameString}&badgestatus=${badgeStatusRadio}`
    );
    const data = await res.json();
    if (data.hasOwnProperty('records')) {
      setUserDataList(data.records);
    }
  };

  // Export Data handle
  const [exportDataEl, setExportDataEl] = useState<null | HTMLElement>(null);
  const isExportDataOpen = Boolean(exportDataEl);
  const handleExportDataClick = (event: MouseEvent<HTMLButtonElement>) => {
    setExportDataEl(event.currentTarget);
  };
  const handleExportDataClose = () => {
    setExportDataEl(null);
  };

  const handleExportXLSX = () => {
    const exportData = userDataList.map((item) => {
      return _lodash.pick(item, [
        'vipId',
        'badgeName',
        'badgeStatus',
        'badgeAwardedDate',
      ]);
    });

    const ws = utils.json_to_sheet(exportData);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'Data');
    writeFileXLSX(wb, `${dayjs()}-BadgeGetList.xlsx`);
    handleExportDataClose();
  };

  useEffect(() => {
    const getBadgeRecords = async () => {
      const res = await fetch('/backstage/badges/names');
      const data = await res.json();
      setBadgeNameList(data);
    };

    getBadgeRecords();
  }, []);

  const virtualRow = ({
    index,
    style,
    data,
  }: {
    index: number;
    style: CSSProperties;
    data: IApiBadgeRecord[];
  }) => {
    const currentData = data[index];
    const isOdd = index % 2 === 0;

    return (
      <Grid2
        container
        sx={{ backgroundColor: isOdd ? 'rgba(0, 0, 0, 0.04)' : '' }}
        style={style}
      >
        <Grid2 size={3}>
          <Typography
            component="h5"
            sx={{ padding: '1rem', fontWeight: 'medium' }}
          >
            {currentData.vipId}
          </Typography>
        </Grid2>
        <Grid2 size={3}>
          <Typography
            component="h5"
            sx={{ padding: '1rem', fontWeight: 'medium' }}
          >
            {currentData.badgeName}
          </Typography>
        </Grid2>
        <Grid2 size={3}>
          <Typography
            component="h5"
            sx={{ padding: '1rem', fontWeight: 'medium' }}
          >
            {currentData.badgeStatus}
          </Typography>
        </Grid2>
        <Grid2 size={3}>
          <Typography
            component="h5"
            sx={{ padding: '1rem', fontWeight: 'medium' }}
          >
            {currentData.badgeAwardedDate}
          </Typography>
        </Grid2>
      </Grid2>
    );
  };

  return (
    <Box sx={{ px: '1.5rem', width: '100%' }}>
      <Box sx={{ py: '1.5rem' }}>
        <Grid2 container spacing={2} sx={{ mb: '1rem' }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Grid2 size={{ xl: 2, lg: 4, xs: 12 }}>
              <InputLabel
                id="badge-get-time"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                開始時間
              </InputLabel>
              <DemoContainer components={['DatePicker']}>
                <DatePicker
                  maxDate={dayjs()}
                  slotProps={{ textField: { size: 'small' } }}
                  onChange={(e) => handleDateChange('start', e)}
                  value={startDate}
                />
              </DemoContainer>
            </Grid2>
            <Grid2 size={{ xl: 2, lg: 4, xs: 12 }}>
              <InputLabel
                id="badge-get-time"
                sx={{ flexGrow: '1', color: 'black' }}
              >
                結束時間
              </InputLabel>
              <DemoContainer components={['DatePicker']}>
                <DatePicker
                  disabled={!startDate}
                  maxDate={dateRange ?? undefined}
                  minDate={startDate ?? undefined}
                  slotProps={{ textField: { size: 'small' } }}
                  onChange={(e) => handleDateChange('end', e)}
                  value={endDate}
                />
              </DemoContainer>
            </Grid2>
          </LocalizationProvider>
          <Grid2 size={{ xl: 2, lg: 4, xs: 12 }}>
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
                <Box component="span" sx={{ fontSize: '12px', color: 'gray' }}>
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
              sx={{ mt: '0.5rem' }}
            >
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
            </Select>
          </Grid2>
          <Grid2 size={2.8}>
            <Box>
              <FormControl>
                <FormLabel id="badgeStatus" sx={{ color: 'text.primary' }}>
                  取得狀態
                </FormLabel>
                <RadioGroup
                  row
                  name="badgeStatusRadio"
                  defaultValue=""
                  onChange={handleBadgeStatus}
                  sx={{ marginTop: '6px' }}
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
        </Grid2>
        <Grid2 container spacing={2} sx={{ height: '100%', alignItems: 'end' }}>
          <Grid2 size={2}>
            <InputLabel
              htmlFor="badge-category-search"
              sx={{ flexGrow: '1', color: 'black' }}
            >
              搜尋
            </InputLabel>
            <TextField
              id="search-badge"
              size="small"
              sx={{
                width: '100%',
                '.MuiOutlinedInput-root': {},
              }}
              onChange={handleVipId}
              defaultValue={searchVipId}
              placeholder="查詢指定使用者"
            />
          </Grid2>
          <Grid2
            size={2}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={getBadgeRecords}
              disabled={!(endDate || searchVipId)}
            >
              查詢
            </Button>
            <Button
              variant="contained"
              size="large"
              onClick={handleExportDataClick}
              disabled={!userDataList.length}
            >
              匯出
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={exportDataEl}
              open={isExportDataOpen}
              onClose={handleExportDataClose}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
            >
              <MenuItem onClick={handleExportXLSX}>Excel</MenuItem>
              <MenuItem onClick={handleExportDataClose} disabled>
                CSV
              </MenuItem>
              <MenuItem onClick={handleExportDataClose} disabled>
                PDF
              </MenuItem>
            </Menu>
          </Grid2>
        </Grid2>
        {/* <Grid2 container spacing={2}>
          <Grid2 size={6}>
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
            </Stack>
          </Grid2>
        </Grid2> */}
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0px 0px 1px 1px gray',
          borderRadius: '3px',
        }}
        style={{ height: userDataList.length ? 'calc(100dvh - 329px)' : '' }}
      >
        <Grid2
          container
          sx={{
            textAlign: 'center',
            backgroundColor: '#20242a',
            color: '#fff',
          }}
        >
          <Grid2 size={3}>
            <Typography
              component="h5"
              sx={{ padding: '1rem', fontWeight: 'medium' }}
            >
              會員帳號
            </Typography>
          </Grid2>
          <Grid2 size={3}>
            <Typography
              component="h5"
              sx={{ padding: '1rem', fontWeight: 'medium' }}
            >
              徽章名稱
            </Typography>
          </Grid2>
          <Grid2 size={3}>
            <Typography
              component="h5"
              sx={{ padding: '1rem', fontWeight: 'medium' }}
            >
              獲得狀態
            </Typography>
          </Grid2>
          <Grid2 size={3}>
            <Typography
              component="h5"
              sx={{ padding: '1rem', fontWeight: 'medium' }}
            >
              獲得時間
            </Typography>
          </Grid2>
        </Grid2>
        <Box sx={{ flexGrow: '1', textAlign: 'center' }}>
          <AutoSizer>
            {({ height, width }) => (
              <FixedSizeList
                height={height}
                width={width}
                itemCount={userDataList.length}
                itemData={userDataList}
                itemSize={55}
              >
                {virtualRow}
              </FixedSizeList>
            )}
          </AutoSizer>
        </Box>
      </Box>
    </Box>
  );
}
