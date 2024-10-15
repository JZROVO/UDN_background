'use client';

// Related third party imports.
// import { signInWithPopup } from 'firebase/auth';
import Image from 'next/image';
import { Button, Typography } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';

// Local application/library specific imports.
import logo from '../../../public/logo-w.png';
// import { auth, googleAuthProvider } from "@/utils/firebase";
import styles from './LoginPage.module.scss';

import { useRouter } from 'next/navigation';

// Stateless vars declare.

function LoginPage() {
  const router = useRouter();

  return (
    <main className={styles.main}>
      <section className={styles.loginSection}>
        <Image src={logo} alt="數據中心logo" width={300} priority />
        <Typography
          variant="h1"
          fontWeight="bold"
          fontSize={{ xs: 22, sm: 28 }}
        >
          徽章後台管理 - 登入
        </Typography>
        <Button
          size="large"
          startIcon={<GoogleIcon />}
          // onClick={() => {
          //   signInWithPopup(auth, googleAuthProvider);
          // }}
          onClick={() => router.push('/badges')}
          variant="contained"
          sx={{ backgroundColor: '#bf9932' }}
        >
          Sign in with google
        </Button>
      </section>
    </main>
  );
}

export default LoginPage;
