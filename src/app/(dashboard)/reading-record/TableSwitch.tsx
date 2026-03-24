'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
} from '@mui/material';

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
}

export default function SimpleTableWithPagination({ data }: Props) {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  // 只顯示當前頁 20 筆
  const currentRows = data.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper sx={{ width: '100%', mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>NO</TableCell>
            <TableCell>帳號</TableCell>
            <TableCell>閱讀時間</TableCell>
            <TableCell>閱讀身分</TableCell>
            <TableCell>平台</TableCell>
            <TableCell>Cate01</TableCell>
            <TableCell>Cate02</TableCell>
            <TableCell>作者</TableCell>
            <TableCell>文章上線時間</TableCell>
            <TableCell>文章標題</TableCell>
            <TableCell>文章URL</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {currentRows.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{page * rowsPerPage + index + 1}</TableCell>
              <TableCell>{row.vipId}</TableCell>
              <TableCell>
                {row.readTime ? new Date(row.readTime).toLocaleString() : '-'}
              </TableCell>
              <TableCell>{row.authType}</TableCell>
              <TableCell>{row.device}</TableCell>
              <TableCell>{row.cateName}</TableCell>
              <TableCell>{row.subName}</TableCell>
              <TableCell>{row.reporter}</TableCell>
              <TableCell>
                {row.publishTime
                  ? new Date(row.publishTime).toLocaleString()
                  : '-'}
              </TableCell>
              <TableCell>{row.headline}</TableCell>
              <TableCell>
                <a href={row.url} target="_blank" rel="noreferrer">
                  {row.url}
                </a>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Box
        display="flex"
        justifyContent="flex-end"
        alignItems="center"
        sx={{ mt: 1 }}
      >
        {data.length >= 500 && (
          <Typography variant="body2" color="text.secondary">
            資料超過 500 筆，請下載查看全部資料。
          </Typography>
        )}

        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[10]}
        />
      </Box>
    </Paper>
  );
}
