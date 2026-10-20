import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import useApi from "../utils/useApi";
import { compact } from "../utils/format";
import DataState from "./DataState";

const Section = ({ title, main, mainColor, sub, items }) => (
  <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
    <Typography variant="h6" gutterBottom>
      {title}
    </Typography>
    <Stack
      direction="row"
      spacing={4}
      alignItems="center"
      divider={<Divider orientation="vertical" flexItem />}
    >
      <Box>
        <Typography variant="h4" color={mainColor}>
          {main}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {sub}
        </Typography>
      </Box>
      <Stack spacing={1}>
        {items.map(([label, value]) => (
          <Typography key={label} variant="body2" color="text.secondary">
            {label}{" "}
            <Box component="span" sx={{ ml: 1, color: "text.primary" }}>
              {value}
            </Box>
          </Typography>
        ))}
      </Stack>
    </Stack>
  </Paper>
);

const Summary = () => {
  const { data: holdings, loading, error } = useApi("/allHoldings");

  const investment = holdings.reduce((s, h) => s + h.avg * h.qty, 0);
  const current = holdings.reduce((s, h) => s + h.price * h.qty, 0);
  const pnl = current - investment;
  const pct = investment ? (pnl / investment) * 100 : 0;
  const up = pnl >= 0;

  return (
    <>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Hi, User!
      </Typography>

      <DataState loading={loading} error={error} />

      <Section
        title="Equity"
        main="3.74k"
        sub="Margin available"
        items={[
          ["Margins used", "0"],
          ["Opening balance", "3.74k"],
        ]}
      />

      <Section
        title={`Holdings (${holdings.length})`}
        main={`${compact(pnl)} (${up ? "+" : ""}${pct.toFixed(2)}%)`}
        mainColor={up ? "success.main" : "error.main"}
        sub="P&L"
        items={[
          ["Current value", compact(current)],
          ["Investment", compact(investment)],
        ]}
      />
    </>
  );
};

export default Summary;
