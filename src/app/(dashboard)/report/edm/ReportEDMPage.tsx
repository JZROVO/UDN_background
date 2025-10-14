'use client';

import { useState } from 'react';

import {
  Box,
  Grid2 as Grid,
  Button,
  Paper,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  LinearProgress,
} from '@mui/material';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckIcon from '@mui/icons-material/Check';

// API 回傳資料格式
interface EDM {
  fileName: string;
  reportName: string;
}

// 卡片型別
interface EDMCardProps extends Partial<EDMWhite> {
  foundEDM?: EDM;
  isProcessing: boolean;
}

interface EDMWhite {
  edmLabel: string;
  edmCode: string;
}

// 白名單比對
const edmWhiteList: EDMWhite[] = [
  {
    edmLabel: '年訂戶跨部信',
    edmCode: 'A',
  },
  {
    edmLabel: '年訂戶轉會員信',
    edmCode: 'B',
  },
  {
    edmLabel: '年訂戶簡訊',
    edmCode: 'C',
  },
  {
    edmLabel: '其他訂戶跨部信',
    edmCode: 'D',
  },
  {
    edmLabel: '其他訂戶轉會員信',
    edmCode: 'E',
  },
  {
    edmLabel: '其他訂戶簡訊',
    edmCode: 'F',
  },
  {
    edmLabel: '會員信',
    edmCode: 'G',
  },
  {
    edmLabel: '會員簡訊',
    edmCode: 'H',
  },
];

const BASE_API_URL = process.env.NEXT_PUBLIC_EDM_API_BASE_URL;

// 卡片元件
const EDMCard = ({
  edmLabel,
  edmCode,
  foundEDM,
  isProcessing,
}: EDMCardProps) => {
  return (
    <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
      <Card
        variant="outlined"
        sx={{
          height: '100%',
          border: '0',
          boxShadow: '0 0 1px 1px var(--mui-palette-info-main)',
          transition: 'all .3s ease-in',
          '&:hover': {
            boxShadow: '0 0 20px 3px var(--mui-palette-secondary-main)',
            border: '0',
          },
        }}
      >
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
          }}
        >
          <Stack
            direction="row"
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <Box>
              <Typography variant="h6" component="h5">
                {edmLabel}
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                {edmCode}名單
              </Typography>
            </Box>
            <Chip
              icon={foundEDM ? <CheckIcon /> : <AccessTimeIcon />}
              label={foundEDM ? '已完成' : '待處理'}
              color={foundEDM && 'success'}
            />
          </Stack>
          {isProcessing && !foundEDM && (
            <LinearProgress
              color="error"
              sx={{ marginBottom: '2rem' }}
            ></LinearProgress>
          )}

          {foundEDM ? (
            <Button
              href={`${BASE_API_URL}/bq/download?fileName=${foundEDM.fileName}&reportName=${foundEDM.reportName}`}
              variant="contained"
              color="success"
              sx={{
                width: '100%',
                padding: '1rem 0',
                fontSize: '1.2rem',
              }}
            >
              下載
            </Button>
          ) : (
            <Paper
              variant="outlined"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '1.25rem 0',
                borderStyle: 'dashed solid;',
              }}
            >
              <AccessTimeIcon />
              待數據
            </Paper>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
};

export default function ReportEDMPage() {
  const [edmList, setEdmList] = useState<EDM[]>([]);
  const [isEDMProcess, setIsEDMProcess] = useState<boolean>(false);

  /**
   * * SSE request A ~ H EDM 名單
   */
  function getEDMList() {
    setIsEDMProcess(true);
    setEdmList([]);

    const evtSource = new EventSource(`${BASE_API_URL}/sse/edmList`);

    evtSource.addEventListener('message', (event) => {
      setEdmList((prev) => [...prev, JSON.parse(event.data)]);
    });

    evtSource.addEventListener('end', () => {
      setIsEDMProcess(false);
      evtSource.close();
    });
  }

  return (
    <>
      <Box sx={{ px: '1.5rem', width: '100%' }}>
        <Box sx={{ py: '1.5rem' }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <Paper></Paper>
            <Paper></Paper>
            <Button
              variant="contained"
              onClick={getEDMList}
              disabled={isEDMProcess}
            >
              開始生成
            </Button>
          </Box>
          <Grid container spacing={2} sx={{ mb: '1rem' }}>
            {edmWhiteList.map((edm) => {
              const foundEDM = edmList.find((item) =>
                item.reportName.startsWith(edm.edmCode)
              );
              return (
                <EDMCard
                  key={edm.edmCode}
                  isProcessing={isEDMProcess}
                  foundEDM={foundEDM}
                  {...edm}
                ></EDMCard>
              );
            })}
          </Grid>
        </Box>
      </Box>
    </>
  );
}
