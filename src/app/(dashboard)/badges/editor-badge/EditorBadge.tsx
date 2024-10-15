import {
  Box,
  Button,
  Container,
  Grid2,
  InputLabel,
  TextField,
  Select,
  MenuItem,
} from '@mui/material';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import NavLink from '@/components/NavLink';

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
            <InputLabel htmlFor="search-badge">搜尋</InputLabel>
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
          <Grid2 size={2}>
            <NavLink href="/badges/add-badge">
              <Button type="button" variant="contained">
                新增
              </Button>
            </NavLink>
          </Grid2>
        </Grid2>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Dessert (100g serving)</TableCell>
              <TableCell align="right">Calories</TableCell>
              <TableCell align="right">Fat&nbsp;(g)</TableCell>
              <TableCell align="right">Carbs&nbsp;(g)</TableCell>
              <TableCell align="right">Protein&nbsp;(g)</TableCell>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default EditorBadge;
