import { AppBar, Box, Stack, Toolbar, Typography } from "@mui/material";
import Menu from "./Menu";
import { fmt } from "../utils/format";

const indices = [
  { name: "NIFTY 50", points: 24850.45, percent: 0.5 },
  { name: "SENSEX", points: 81250.1, percent: -0.2 },
];

function TopBar() {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ gap: 3 }}>
        <Box
          component="img"
          src="/logo.png"
          alt="Zerodha"
          sx={{ height: 28 }}
        />

        <Stack
          direction="row"
          spacing={4}
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          {indices.map((i) => {
            const up = i.percent >= 0;
            const color = up ? "success.main" : "error.main";
            return (
              <Stack
                key={i.name}
                direction="row"
                spacing={1}
                alignItems="baseline"
              >
                <Typography
                  variant="caption"
                  fontWeight={500}
                  color="text.secondary"
                >
                  {i.name}
                </Typography>
                <Typography variant="body2" fontWeight={500} color={color}>
                  {fmt(i.points)}
                </Typography>
                <Typography variant="caption" color={color}>
                  {up ? "+" : ""}
                  {i.percent}%
                </Typography>
              </Stack>
            );
          })}
        </Stack>

        <Box sx={{ flexGrow: 1 }} />
        <Menu />
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
