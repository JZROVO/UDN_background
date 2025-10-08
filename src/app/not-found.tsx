import Button from '@mui/material/Button';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          maxWidth: 720,
          width: '100%',
          padding: '2rem',
          borderRadius: 12,
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <Image
            src="/logo-w.png"
            alt="Not found"
            width={420}
            height={260}
            priority
            style={{ maxWidth: '100%', height: 'auto' }}
          />
        </div>

        <h1 style={{ margin: '0 0 8px', fontSize: 28 }}>找不到頁面</h1>
        <p style={{ margin: '0 0 20px', color: '#475569' }}>
          無法找到您請求的資源。請確認網址或回到首頁。
        </p>
        <Button
          variant="contained"
          sx={{ backgroundColor: '#bf9932', width: '100%' }}
        >
          <Link
            href="/"
            style={{
              color: '#fff',
              borderRadius: 8,
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            回到首頁
          </Link>
        </Button>
      </div>
    </main>
  );
}
