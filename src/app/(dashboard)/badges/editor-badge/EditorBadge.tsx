import {
  Box,
  Button,
  Container,
  Grid2,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  MenuItem,
} from '@mui/material';

import NavLink from '@/components/NavLink';

import AddIcon from '@mui/icons-material/Add';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

function EditorBadge() {
  return (
    <Container maxWidth="xl" sx={{ my: '1.5rem' }}>
      <Box sx={{ mb: '1.5rem' }}>
        <Grid2 container spacing={4} sx={{ mb: '1rem' }}>
          <Grid2 size={4}>
            <InputLabel htmlFor="search-badge" sx={{ flexGrow: '1' }}>
              搜尋
            </InputLabel>
            <Grid2 container>
              <Grid2 size={8}>
                <TextField
                  id="search-badge"
                  size="small"
                  sx={{ width: '100%' }}
                />
              </Grid2>
              <Grid2 size={4}>
                <Button
                  type="button"
                  variant="contained"
                  size="small"
                  sx={{ height: '100%' }}
                >
                  尋找
                </Button>
              </Grid2>
            </Grid2>
          </Grid2>
          <Grid2 sx={{ flexGrow: '1' }} size={6}>
            <InputLabel htmlFor="filter-badge">篩選</InputLabel>
            <Box>
              <Grid2 container spacing={2}>
                <Grid2 size={4}>
                  <Select size="small" id="filter-badge" value={''} fullWidth>
                    <MenuItem value="新手成就">新手成就</MenuItem>
                    <MenuItem value="成長">成長</MenuItem>
                    <MenuItem value="行為分析">行為分析</MenuItem>
                  </Select>
                </Grid2>
                <Grid2 size={4}>
                  <TextField
                    id="search-badge"
                    size="small"
                    sx={{ width: '100%' }}
                  />
                </Grid2>
              </Grid2>
            </Box>
          </Grid2>
          <Grid2
            size={2}
            sx={{ display: 'flex', justifyContent: 'end', alignItems: 'end' }}
          >
            <Box sx={{ alignSelf: 'end' }}>
              <NavLink href="/badges/add-badge">
                <Button type="button" variant="contained">
                  <AddIcon />
                  新增徽章
                </Button>
              </NavLink>
            </Box>
          </Grid2>
        </Grid2>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>名稱</TableCell>
              <TableCell align="right">分類</TableCell>
              <TableCell align="right">獲得條件</TableCell>
              <TableCell align="right">限定身分</TableCell>
              <TableCell align="right">有效期限</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                <TableCell align="right">{row.calories}</TableCell>
                <TableCell align="right">{row.fat}</TableCell>
                <TableCell align="right">{row.carbs}</TableCell>
                <TableCell align="right">{row.protein}</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default EditorBadge;
