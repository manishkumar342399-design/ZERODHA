import { Box } from "@mui/material";
import TopBar from "./TopBar";
import Dashboard from "./Dashboard";

function Home() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <TopBar />
      <Dashboard />
    </Box>
  );
}

export default Home;
