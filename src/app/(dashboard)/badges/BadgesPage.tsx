import Link from 'next/link';
import {
  Card,
  CardActions,
  CardContent,
  Container,
  Grid2,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

function BadgesPage() {
  return (
    <>
      <Container maxWidth={false} sx={{ mt: '1rem' }}>
        <Grid2 container spacing={4}>
          <Grid2 size={{ xs: 12, md: 3 }}>
            <Link href="/badges/add-badge">
              <Card>
                <AddIcon />
              </Card>
            </Link>
          </Grid2>
          <Grid2 size={{ xs: 12, md: 3 }}>
            <Link href='/badges/editor-badge'>
              <Card>卡片</Card>
            </Link>
          </Grid2>
        </Grid2>
      </Container>
    </>
  );
}

export default BadgesPage;
