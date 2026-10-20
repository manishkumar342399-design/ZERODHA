import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import useApi from "../utils/useApi";
import { fmt } from "../utils/format";
import DataState from "./DataState";

const Positions = () => {
  const { data: positions, loading, error } = useApi("/allPositions");

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Positions ({positions.length})
      </Typography>

      <DataState loading={loading} error={error} />

      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Instrument</TableCell>
              <TableCell align="right">Qty.</TableCell>
              <TableCell align="right">Avg.</TableCell>
              <TableCell align="right">LTP</TableCell>
              <TableCell align="right">P&amp;L</TableCell>
              <TableCell align="right">Chg.</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {positions.map((s) => {
              const pnl = (s.price - s.avg) * s.qty;
              return (
                <TableRow key={s._id} hover>
                  <TableCell>{s.product}</TableCell>
                  <TableCell>{s.name}</TableCell>
                  <TableCell align="right">{s.qty}</TableCell>
                  <TableCell align="right">{fmt(s.avg)}</TableCell>
                  <TableCell align="right">{fmt(s.price)}</TableCell>
                  <TableCell
                    align="right"
                    sx={{ color: pnl >= 0 ? "success.main" : "error.main" }}
                  >
                    {fmt(pnl)}
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      color: String(s.day).startsWith("-")
                        ? "error.main"
                        : "success.main",
                    }}
                  >
                    {s.day}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Positions;
