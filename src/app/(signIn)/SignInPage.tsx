'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { Box, Button, Typography } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import { jwtDecode } from 'jwt-decode';
import { auth, googleAuthProvider } from '@/lib/firebase';

import logo from '/public/logo-w.png';
import styles from './SignInPage.module.scss';

function SignInPage() {
  const router = useRouter();

  const userSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleAuthProvider);
      const credential = await GoogleAuthProvider.credentialFromResult(result);
      localStorage.setItem(
        'UDN_userdata',
        JSON.stringify(result.user.providerData[0])
      );
      const idToken = credential?.idToken as string;
      const decodeToken = jwtDecode(idToken);
      document.cookie = `BadgeToken=${idToken}; expires=${new Date(decodeToken.exp! * 1000)}; path=/`;
      router.push('/badges/badge-add');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className={styles.main}>
      <section className={styles.loginSection}>
        <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
          <Image
            src={logo}
            alt="數據中心logo"
            priority
            width={300}
            height={0}
          />
        </Box>
        <Typography
          variant="h1"
          fontWeight="bold"
          fontSize={{ xs: 22, sm: 28 }}
        >
          {process.env.NEXT_PUBLIC_APP_NAME} - 登入
        </Typography>
        <Button
          size="large"
          startIcon={<GoogleIcon />}
          variant="contained"
          sx={{ backgroundColor: '#bf9932' }}
          onClick={userSignIn}
        >
          Sign in with google
        </Button>
      </section>
    </main>
  );
}

export default SignInPage;
