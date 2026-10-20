import {
  Box,
  Paper,
  Stack,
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
import StatCard from "./StatCard";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const { data: holdings, loading, error } = useApi("/allHoldings");

  const investment = holdings.reduce((s, h) => s + h.avg * h.qty, 0);
  const current = holdings.reduce((s, h) => s + h.price * h.qty, 0);
  const pnl = current - investment;
  const pct = investment ? (pnl / investment) * 100 : 0;

  const chartData = {
    labels: holdings.map((s) => s.name),
    datasets: [
      {
        label: "Stock Price",
        data: holdings.map((s) => s.price),
        backgroundColor: "rgba(65, 132, 243, 0.6)",
      },
    ],
  };

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Holdings ({holdings.length})
      </Typography>

      <DataState loading={loading} error={error} />

      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Instrument</TableCell>
              <TableCell align="right">Qty.</TableCell>
              <TableCell align="right">Avg. cost</TableCell>
              <TableCell align="right">LTP</TableCell>
              <TableCell align="right">Cur. val</TableCell>
              <TableCell align="right">P&amp;L</TableCell>
              <TableCell align="right">Net chg.</TableCell>
              <TableCell align="right">Day chg.</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {holdings.map((s) => {
              const cur = s.price * s.qty;
              const stockPnl = cur - s.avg * s.qty;
              const pnlColor = stockPnl >= 0 ? "success.main" : "error.main";
              const dayColor = String(s.day).startsWith("-")
                ? "error.main"
                : "success.main";
              return (
                <TableRow key={s._id} hover>
                  <TableCell>{s.name}</TableCell>
                  <TableCell align="right">{s.qty}</TableCell>
                  <TableCell align="right">{fmt(s.avg)}</TableCell>
                  <TableCell align="right">{fmt(s.price)}</TableCell>
                  <TableCell align="right">{fmt(cur)}</TableCell>
                  <TableCell align="right" sx={{ color: pnlColor }}>
                    {fmt(stockPnl)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: pnlColor }}>
                    {s.net}
                  </TableCell>
                  <TableCell align="right" sx={{ color: dayColor }}>
                    {s.day}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ my: 3 }}>
        <StatCard label="Total investment" value={fmt(investment)} />
        <StatCard label="Current value" value={fmt(current)} />
        <StatCard
          label="P&L"
          value={`${fmt(pnl)} (${pnl >= 0 ? "+" : ""}${pct.toFixed(2)}%)`}
          color={pnl >= 0 ? "success.main" : "error.main"}
        />
      </Stack>

      <Paper variant="outlined" sx={{ p: 2, maxWidth: 900 }}>
        <Box>
          <VerticalGraph data={chartData} />
        </Box>
      </Paper>
    </>
  );
};

export default Holdings;
