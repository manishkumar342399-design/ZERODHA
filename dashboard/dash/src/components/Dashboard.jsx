import { Navigate, Route, Routes } from "react-router-dom";
import { Box } from "@mui/material";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

function Dashboard() {
  return (
    <GeneralContextProvider>
      <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
        <WatchList />
        <Box component="main" sx={{ flex: 1, overflowY: "auto", p: 3 }}>
          <Routes>
            <Route index element={<Summary />} />
            <Route path="orders" element={<Orders />} />
            <Route path="holdings" element={<Holdings />} />
            <Route path="positions" element={<Positions />} />
            <Route path="funds" element={<Funds />} />
            <Route path="apps" element={<Apps />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </Box>
    </GeneralContextProvider>
  );
}

export default Dashboard;
