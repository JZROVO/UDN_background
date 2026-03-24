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

            <TableCell>閱讀次數</TableCell>
            <TableCell>最後閱讀時間</TableCell>
            <TableCell>政治</TableCell>
            <TableCell>國際</TableCell>
            <TableCell>財經</TableCell>
            <TableCell>教育</TableCell>
            <TableCell>生活</TableCell>
            <TableCell>兩岸</TableCell>
            <TableCell>軍武</TableCell>
            <TableCell>評論</TableCell>
            <TableCell>聽幕後</TableCell>
            <TableCell>專題</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {currentRows.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{page * rowsPerPage + index + 1}</TableCell>
              <TableCell>{row.vipId}</TableCell>
              <TableCell>{row.pageViews}</TableCell>
              <TableCell>
                {row.readTimeEnd
                  ? new Date(row.readTimeEnd).toLocaleString()
                  : '-'}
              </TableCell>

              <TableCell>{row.politics}</TableCell>
              <TableCell>{row.internation}</TableCell>
              <TableCell>{row.finance}</TableCell>
              <TableCell>{row.education}</TableCell>
              <TableCell>{row.lifestyle}</TableCell>
              <TableCell>{row.crossstrait}</TableCell>
              <TableCell>{row.military}</TableCell>
              <TableCell>{row.opinion}</TableCell>
              <TableCell>{row.podcast}</TableCell>
              <TableCell>{row.theme}</TableCell>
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
