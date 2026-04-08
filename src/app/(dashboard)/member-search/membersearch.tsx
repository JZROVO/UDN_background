'use client';

import { Box, Button } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';

export default function CenterButtons() {
  // 三個按鈕的網址
  const buttons = [
    {
      label: '閱讀紀錄快查',
      href: 'https://udn-digital-center-read-records.web.app/',
    },
    {
      label: '查詢會員帳號',
      href: 'https://udn-digital-center-cas-features.web.app/for-customer-service/',
    },
    {
      label: '查詢會員資料',
      href: 'https://udn-digital-center-cas-features.web.app/for-digital-center/',
    },
  ];

  return (
    <Box
      sx={{
        height: '100vh', // 滿版高度
        display: 'flex',
        flexDirection: 'column', // 垂直排列
        justifyContent: 'center', // 垂直置中
        alignItems: 'center', // 水平置中
        gap: 2, // 按鈕間距，單位 theme.spacing(2) ~ 16px
      }}
    >
      {buttons.map((btn, index) => (
        <Button
          key={index}
          variant="contained"
          href={btn.href}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<LaunchIcon />}
          sx={{
            px: 3,
            py: 1,
            fontSize: '14px',
            fontWeight: 600,
            borderRadius: '999px',
            textTransform: 'none',
            width: 'auto',
            minWidth: 'unset',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
            },
          }}
        >
          {btn.label}
        </Button>
      ))}
    </Box>
  );
}
