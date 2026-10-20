import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Divider from "@mui/material/Divider";

import SearchBox from "./search";

const quickLinks = [
  "Track account opening",
  "Track segment activation",
  "Intraday",
  "Margins",
  "Kite user manual",
];

const featured = [
  "Current Takeovers and Delisting - January 2024",
  "Latest Intraday leverages - MIS & CO",
];

const whiteLinkSx = {
  color: "#fff",
  textDecorationColor: "rgba(255,255,255,0.6)",
  "&:hover": { color: "#fff", textDecorationColor: "#fff" },
  "&:visited": { color: "#fff" },
};

const headingSx = {
  fontWeight: 400,
  mb: 2,
  fontSize: { xs: "1.15rem", md: "1.35rem" },
};

function Hero() {
  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "rgb(56, 126, 209)",
        color: "#fff",
        py: { xs: 4, md: 6 },
        mt: 5,
      }}
    >
      <Container maxWidth="lg">
        {/* Top bar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 3,
          }}
        >
          <Typography variant="h5" component="h1" sx={{ fontWeight: 400 }}>
            Support Portal
          </Typography>
          <Link
            href="#"
            underline="hover"
            sx={{ ...whiteLinkSx, fontSize: "1rem" }}
          >
            Track Tickets
          </Link>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.3)", mb: 4 }} />

        {/* Two columns on desktop, stacked on mobile */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 4, md: 8 },
          }}
        >
          {/* Search */}
          <Box>
            <Typography variant="h6" component="h2" sx={headingSx}>
              Search for an answer or browse help topics to create a ticket
            </Typography>

            <SearchBox placeholder="Eg: how do I activate F&O, why is my order getting rejected.." />

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              {quickLinks.map((text) => (
                <Link key={text} href="#" underline="hover" sx={whiteLinkSx}>
                  {text}
                </Link>
              ))}
            </Box>
          </Box>

          {/* Featured */}
          <Box>
            <Typography variant="h6" component="h2" sx={headingSx}>
              Featured
            </Typography>

            <Box component="ol" sx={{ pl: 3, m: 0 }}>
              {featured.map((text) => (
                <Box component="li" key={text} sx={{ mb: 1.5 }}>
                  <Link href="#" underline="hover" sx={whiteLinkSx}>
                    {text}
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Hero;
