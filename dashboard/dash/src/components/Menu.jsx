import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Menu as MuiMenu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/orders", label: "Orders" },
  { to: "/holdings", label: "Holdings" },
  { to: "/positions", label: "Positions" },
  { to: "/funds", label: "Funds" },
  { to: "/apps", label: "Apps" },
];

const Menu = () => {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <Stack direction="row" alignItems="center" spacing={0.5}>
      {links.map(({ to, label }) => (
        <Button
          key={to}
          component={NavLink}
          to={to}
          end={to === "/"}
          color="inherit"
          size="small"
          sx={{
            color: "text.secondary",
            "&.active": { color: "secondary.main" },
            "&:hover": { color: "secondary.main" },
          }}
        >
          {label}
        </Button>
      ))}

      <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

      <Box
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          cursor: "pointer",
        }}
      >
        <Avatar
          sx={{
            width: 30,
            height: 30,
            fontSize: "0.75rem",
            bgcolor: "#fce5fc",
            color: "#dd8bdd",
          }}
        >
          ZU
        </Avatar>
        <Typography
          variant="body2"
          sx={{ display: { xs: "none", sm: "block" } }}
        >
          USERID
        </Typography>
      </Box>

      <MuiMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>Profile</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Settings</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Logout</MenuItem>
      </MuiMenu>
    </Stack>
  );
};

export default Menu;
