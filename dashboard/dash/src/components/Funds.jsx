import { Box, Button, Divider, Paper, Stack, Typography } from "@mui/material";
import { fmt } from "../utils/format";

const topRows = [
  {
    label: "Available margin",
    value: 4043.1,
    strong: true,
    color: "primary.main",
  },
  { label: "Used margin", value: 3757.3, strong: true },
  { label: "Available cash", value: 4043.1, strong: true },
];

const balanceRows = [
  { label: "Opening balance", value: 4043.1 },
  { label: "Closing balance", value: 3736.4 },
  { label: "Payin", value: 4064 },
  { label: "SPAN", value: 0 },
  { label: "Delivery margin", value: 0 },
  { label: "Exposure", value: 0 },
  { label: "Options premium", value: 0 },
];

const collateralRows = [
  { label: "Collateral (Liquid funds)", value: 0 },
  { label: "Collateral (Equity)", value: 0 },
  { label: "Total collateral", value: 0 },
];

const Row = ({ label, value, strong, color }) => (
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    sx={{ py: 0.75 }}
  >
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography
      variant={strong ? "h6" : "body2"}
      color={color || "text.primary"}
    >
      {fmt(value)}
    </Typography>
  </Stack>
);

const Funds = () => (
  <>
    <Stack
      direction="row"
      spacing={1.5}
      alignItems="center"
      justifyContent="flex-end"
      sx={{ mb: 3 }}
    >
      <Typography variant="caption" color="text.secondary">
        Instant, zero-cost fund transfers with UPI
      </Typography>
      <Button variant="contained" color="success">
        Add funds
      </Button>
      <Button variant="contained">Withdraw</Button>
    </Stack>

    <Box
      sx={{
        display: "grid",
        gap: 3,
        gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
      }}
    >
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Equity
        </Typography>
        {topRows.map((r) => (
          <Row key={r.label} {...r} />
        ))}
        <Divider sx={{ my: 1.5 }} />
        {balanceRows.map((r) => (
          <Row key={r.label} {...r} />
        ))}
        <Divider sx={{ my: 1.5 }} />
        {collateralRows.map((r) => (
          <Row key={r.label} {...r} />
        ))}
      </Paper>

      <Paper
        variant="outlined"
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          textAlign: "center",
        }}
      >
        <Typography color="text.secondary">
          You don&apos;t have a commodity account
        </Typography>
        <Button variant="contained">Open account</Button>
      </Paper>
    </Box>
  </>
);

export default Funds;
