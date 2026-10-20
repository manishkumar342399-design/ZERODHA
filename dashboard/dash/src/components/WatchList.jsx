import { useContext, useState } from "react";
import {
  Box,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Tooltip,
  Typography,
  Button,
} from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
  Search,
} from "@mui/icons-material";

import GeneralContext from "./GeneralContext";
import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnutChart";
import { fmt } from "../utils/format";

const colors = [
  "rgba(255, 99, 132, 0.5)",
  "rgba(54, 162, 235, 0.5)",
  "rgba(255, 206, 86, 0.5)",
  "rgba(75, 192, 192, 0.5)",
  "rgba(153, 102, 255, 0.5)",
  "rgba(255, 159, 64, 0.5)",
];

const WatchListItem = ({ stock }) => {
  const { openOrderWindow } = useContext(GeneralContext);
  const color = stock.isDown ? "error.main" : "success.main";

  return (
    <Box
      component="li"
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 1.5,
        borderBottom: 1,
        borderColor: "divider",
        "&:hover": { bgcolor: "action.hover" },
        "&:hover .actions": { display: "flex" },
      }}
    >
      <Typography variant="body2" color={color}>
        {stock.name}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center">
        <Typography variant="caption" color="text.secondary">
          {stock.percent}
        </Typography>
        {stock.isDown ? (
          <KeyboardArrowDown fontSize="small" color="error" />
        ) : (
          <KeyboardArrowUp fontSize="small" color="success" />
        )}
        <Typography variant="body2" color={color}>
          {fmt(stock.price)}
        </Typography>
      </Stack>

      <Stack
        className="actions"
        direction="row"
        spacing={0.5}
        alignItems="center"
        sx={{
          display: "none",
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          bgcolor: "background.paper",
          pl: 1,
        }}
      >
        <Tooltip title="Buy (B)" arrow>
          <Button
            size="small"
            variant="contained"
            sx={{ minWidth: 40 }}
            onClick={() => openOrderWindow(stock.name, "BUY", stock.price)}
          >
            Buy
          </Button>
        </Tooltip>
        <Tooltip title="Sell (S)" arrow>
          <Button
            size="small"
            variant="contained"
            color="secondary"
            sx={{ minWidth: 40 }}
            onClick={() => openOrderWindow(stock.name, "SELL", stock.price)}
          >
            Sell
          </Button>
        </Tooltip>
        <Tooltip title="Analytics (A)" arrow>
          <IconButton size="small">
            <BarChartOutlined fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="More" arrow>
          <IconButton size="small">
            <MoreHoriz fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
};

const WatchList = () => {
  const [query, setQuery] = useState("");
  const filtered = watchlist.filter((s) =>
    s.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const data = {
    labels: filtered.map((s) => s.name),
    datasets: [
      {
        label: "Price",
        data: filtered.map((s) => s.price),
        backgroundColor: colors,
        borderColor: colors.map((c) => c.replace("0.5", "1")),
        borderWidth: 1,
      },
    ],
  };

  return (
    <Box
      sx={{
        width: "32%",
        minWidth: 300,
        maxWidth: 420,
        overflowY: "auto",
        bgcolor: "background.paper",
        borderRight: 1,
        borderColor: "divider",
      }}
    >
      <Box sx={{ p: 1.5 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="caption" color="text.secondary">
                    {filtered.length} / 50
                  </Typography>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
        {filtered.map((stock) => (
          <WatchListItem key={stock.name} stock={stock} />
        ))}
      </Box>

      {filtered.length > 0 && (
        <Box sx={{ p: 3 }}>
          <DoughnutChart data={data} />
        </Box>
      )}
    </Box>
  );
};

export default WatchList;
