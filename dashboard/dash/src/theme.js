import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#4184f3" },
    secondary: { main: "#ff5722" },
    success: { main: "#2e9e3f" },
    error: { main: "#df514c" },
    background: { default: "#f5f6f8", paper: "#ffffff" },
    text: { primary: "#333333", secondary: "#777777" },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 300 },
    h5: { fontWeight: 300 },
    h6: { fontWeight: 400 },
    button: { textTransform: "none", fontWeight: 500 },
  },
  shape: { borderRadius: 6 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTableCell: {
      styleOverrides: {
        head: { color: "#919191", fontWeight: 400, fontSize: "0.8rem" },
      },
    },
  },
});

export default theme;
