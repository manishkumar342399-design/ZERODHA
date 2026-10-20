import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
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

const Orders = () => {
  const { data: orders, loading, error } = useApi("/allOrders");

  if (!loading && !error && orders.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          You haven&apos;t placed any orders today
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Get started
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Orders ({orders.length})
      </Typography>

      <DataState loading={loading} error={error} />

      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Instrument</TableCell>
              <TableCell align="right">Qty.</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Mode</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o._id} hover>
                <TableCell>{o.name}</TableCell>
                <TableCell align="right">{o.qty}</TableCell>
                <TableCell align="right">{fmt(o.price)}</TableCell>
                <TableCell align="right">
                  <Chip
                    size="small"
                    label={o.mode}
                    color={o.mode === "BUY" ? "primary" : "secondary"}
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Orders;
