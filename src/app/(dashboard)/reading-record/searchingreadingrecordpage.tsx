'use client';

import { useState, useEffect } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { Box, Button } from '@mui/material';

import TableSwitch from './TableSwitch';
import NotRepeatedTable from './NotRepeatedTable';
import SearchForm from './component/searchform';

export default function SearchingReadingRecordPage() {
  // 使用者
  const [udnId, setUdnId] = useState('');
  const [identity, setIdentity] = useState('2');
  const [platform, setPlatform] = useState('2');

  // 模式選擇
  const [simpleMode, setSimpleMode] = useState(false);

  // 時間範圍
  const [starttime, setStartTime] = useState<Dayjs | null>(null);
  const [endtime, setEndTime] = useState<Dayjs | null>(null);

  // 簡易模式初始化 starttime / endtime
  useEffect(() => {
    if (simpleMode) {
      const start = dayjs().hour(0).minute(0).second(0).millisecond(0);
      setStartTime(start);
      setEndTime(start.add(24, 'hour'));
    } else {
      // 如果切回標準模式，可以自動帶現在時間
      const now = dayjs();
      setStartTime(now);
      setEndTime(now);
    }
  }, [simpleMode]);

  // 監控使用者改 starttime，自動更新 endtime (+24h)
  useEffect(() => {
    if (simpleMode && starttime) {
      setEndTime(starttime.add(24, 'hour'));
    }
  }, [simpleMode, starttime]);

  // 文章 ID
  const [articleIds, setArticleIds] = useState<string[]>([]);

  // 身分 / 平台
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleIdentityChange = (event: any) => setIdentity(event.target.value);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handlePlatformChange = (event: any) => setPlatform(event.target.value);

  // 查詢狀態
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<string | null>(null);

  // 上傳檔案
  const [fileName, setFileName] = useState('');
  const [vipListid, setVipListid] = useState(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileuploading, setFileUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('請先選擇檔案');
      return;
    }

    setFileUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch(
        'http://10.140.0.108:8121/reports/uploadVipLists',
        { method: 'POST', body: formData }
      );

      const data = await res.json();
      setVipListid(data.vipLists);
      alert(`上傳成功：${data.vipLists}`);
    } catch (error) {
      alert('上傳失敗');
      console.error(error);
    } finally {
      setFileUploading(false);
    }
  };

  // 文章類別
  const quickSelectCategories = [
    121155, 121910, 121909, 122862, 121911, 124443, 121915, 122364,
  ];
  const [categories, setCategories] = useState<number[]>(quickSelectCategories);
  const [subCategories, setSubCategories] = useState<number[]>([]);
  const [quickSelectChecked, setQuickSelectChecked] = useState(true);

  // 清除資料
  const handleClear = () => {
    setUdnId('');
    setIdentity('');
    setPlatform('');
    setStartTime(null);
    setEndTime(null);
    setCategories([]);
    setSubCategories([]);
    setArticleIds([]);
    setFile(null);
    setFileName('');
    setQuickSelectChecked(false);
  };

  // 查詢 API
  const handleSearch = async (type: string) => {
    const payload = simpleMode
      ? {
          vipIds: [],
          vipIdLists: '',
          authType: 99,
          device: 1,
          readTimeStart: starttime?.toISOString(),
          readTimeEnd: endtime?.toISOString(),
          cate01: [],
          cate02: [],
          articleIds: [],
          queryMode: 'DAILY_FIRST_SUBSCRIBERS',
        }
      : {
          vipIds: udnId ? [udnId] : [],
          vipIdLists: vipListid,
          authType: identity,
          device: platform,
          readTimeStart: starttime?.toISOString(),
          readTimeEnd: endtime?.toISOString(),
          cate01: categories,
          cate02: subCategories,
          articleIds: articleIds.map(Number),
          queryMode: 'STANDARD',
        };

    console.log('送出的資料:', JSON.stringify(payload, null, 2));
    setLoading(true);
    setMode(type);

    try {
      const res = await fetch(
        'http://10.140.0.108:8121/reports/readRecordsStream/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      const jobId = data?.jobId;

      if (!jobId) {
        alert('搜尋條件有誤，無法產生報表。');
        setLoading(false);
        return;
      }

      localStorage.setItem('readingRecordJobId', jobId);
      localStorage.setItem('readingRecordMode', type);

      pollJobStatus(jobId);
    } catch (err) {
      console.error(err);
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>({});

  const pollJobStatus = (jobId: string) => {
    let intervalTime = 1000;
    const maxInterval = 10000;

    const poll = async () => {
      try {
        const res = await fetch(
          `http://10.140.0.108:8121/reports/readRecords/${jobId}/status`
        );
        const result = await res.json();

        if (result.status === 'SUCCESS') {
          const resultRes = await fetch(
            `http://10.113.254.66:8121/reports/readRecords/${jobId}/result`
          );
          const reportData = await resultRes.json();
          setData(reportData);
          setLoading(false);
          localStorage.removeItem('readingRecordJobId');
          localStorage.removeItem('readingRecordMode');
        } else if (['FAILED', 'NOT_FOUND'].includes(result.status)) {
          alert('報表產生失敗');
          setLoading(false);
          localStorage.removeItem('readingRecordJobId');
          localStorage.removeItem('readingRecordMode');
        } else {
          intervalTime = Math.min(intervalTime * 2, maxInterval);
          setTimeout(poll, intervalTime);
        }
      } catch (err) {
        console.error('輪詢發生錯誤:', err);
        intervalTime = Math.min(intervalTime * 2, maxInterval);
        setTimeout(poll, intervalTime);
      }
    };
    poll();
  };

  return (
    <Box>
      <Box display="flex" justifyContent="flex-end" px={4} pt={2}>
        <Button
          variant="outlined"
          onClick={() => setSimpleMode((prev) => !prev)}
        >
          {simpleMode ? '切換回標準模式' : '切換成簡易模式'}
        </Button>
      </Box>

      <SearchForm
        simpleMode={simpleMode}
        udnId={udnId}
        setUdnId={setUdnId}
        fileName={fileName}
        handleFileChange={handleFileChange}
        handleUpload={handleUpload}
        fileuploading={fileuploading}
        identity={identity}
        handleIdentityChange={handleIdentityChange}
        platform={platform}
        handlePlatformChange={handlePlatformChange}
        starttime={starttime}
        setStartTime={setStartTime}
        endtime={endtime}
        setEndTime={setEndTime}
        categories={categories}
        setCategories={setCategories}
        subCategories={subCategories}
        setSubCategories={setSubCategories}
        articleIds={articleIds}
        setArticleIds={setArticleIds}
        quickSelectChecked={quickSelectChecked}
        setQuickSelectChecked={setQuickSelectChecked}
      />

      {/* 三個按鈕區 */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
        <Button
          variant="contained"
          onClick={() => handleSearch('read')}
          disabled={loading}
        >
          {loading ? '查詢中...' : '查詢閱讀紀錄'}
        </Button>
        <Button
          variant="contained"
          onClick={() => handleSearch('distinct')}
          disabled={loading}
        >
          {loading ? '查詢中...' : '查詢不重覆名單'}
        </Button>
        <Button variant="outlined" color="secondary" onClick={handleClear}>
          清除
        </Button>
      </Box>
      {data?.exportFiles?.length > 0 && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          {mode === 'read' && data.exportFiles[0] && (
            <Button
              variant="contained"
              onClick={async () => {
                const fileName = data.exportFiles[0].fileName;
                const res = await fetch(`http://10.140.0.108:8121/${fileName}`);
                const blob = await res.blob();
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                link.click();
                window.URL.revokeObjectURL(url);
              }}
            >
              下載閱讀紀錄報表
            </Button>
          )}
          {mode === 'distinct' && data.exportFiles[1] && (
            <Button
              variant="contained"
              color="secondary"
              onClick={async () => {
                const fileName = data.exportFiles[1].fileName;
                const res = await fetch(`http://10.140.0.108:8121/${fileName}`);
                const blob = await res.blob();
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                link.click();
                window.URL.revokeObjectURL(url);
              }}
            >
              下載不重複名單報表
            </Button>
          )}
        </Box>
      )}

      {mode === 'read' && <TableSwitch data={data.readRecords || []} />}
      {mode === 'distinct' && (
        <NotRepeatedTable data={data.readRecordDistincts || []} />
      )}
    </Box>
  );
}
