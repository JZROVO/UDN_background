import { PropsWithChildren } from 'react';

import { Stack, Input, InputLabel } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function BadgeImgUpload({
  label,
  type,
}: PropsWithChildren<{
  label: string;
  type: string;
}>) {
  return (
    <Stack
      direction="column"
      alignItems={{ sm: 'center', md: 'start' }}
      sx={{ width: { sx: '100%', md: '50%' } }}
    >
      <Input
        type="file"
        id={type}
        sx={{
          clip: 'rect(0 0 0 0)',
          clipPath: 'inset(50%)',
          height: 1,
          overflow: 'hidden',
          position: 'absolute',
          bottom: 0,
          left: 0,
          whiteSpace: 'nowrap',
          width: 1,
        }}
      />
      <InputLabel htmlFor={type} sx={{ alignSelf: 'start' }}>
        {label}
      </InputLabel>
      <InputLabel
        htmlFor={type}
        sx={{
          border: '1px solid',
          color: 'black',
          borderRadius: '5px',
          width: '200px',
          height: '160px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          '&:hover': {
            cursor: 'pointer',
          },
        }}
      >
        <CloudUploadIcon />
        上傳圖片
      </InputLabel>
    </Stack>
  );
}

export default BadgeImgUpload;
