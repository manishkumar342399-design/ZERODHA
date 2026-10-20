import { Paper, Typography } from "@mui/material";

const StatCard = ({ label, value, color = "text.primary" }) => (
  <Paper variant="outlined" sx={{ p: 2.5, flex: 1 }}>
    <Typography variant="h5" color={color}>
      {value}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
  </Paper>
);

export default StatCard;
