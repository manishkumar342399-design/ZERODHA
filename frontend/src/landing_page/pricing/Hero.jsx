import React from "react";
import Typography from "@mui/material/Typography";

const offerings = [
  {
    image: "/media/images/pricing0.svg",
    title: "Free equity delivery",
    description:
      "All equity investments (NSE, BSE) are absolutely free - ₹0 brokerage.",
  },
  {
    image: "/media/images/intradayTrades.svg",
    title: "Intraday and F&O trades",
    description:
      "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.",
  },
  {
    image: "/media/images/pricingMF.svg",
    title: "Free direct MF",
    description:
      "All direct mutual fund investments are absolutely free - ₹0 commissions & DP charges.",
  },
];

function Hero() {
  return (
    <div className="container">
      {/* Heading */}
      <div className="row justify-content-center text-center border-bottom pt-5 pb-4">
        <div className="col-12 col-lg-8">
          <Typography
            variant="h3"
            component="h1"
            sx={{
              color: "#424242",
              fontWeight: 400,
              fontSize: { xs: "2rem", md: "2.75rem" },
              mb: 2,
            }}
          >
            Pricing
          </Typography>

          <Typography
            variant="h6"
            component="p"
            sx={{
              color: "#666",
              fontWeight: 400,
              fontSize: { xs: "1.1rem", md: "1.4rem" },
            }}
          >
            Free equity investments and flat &#8377;20 intraday and F&amp;O
            trades
          </Typography>
        </div>
      </div>

      {/* Offerings */}
      <div className="row text-center py-5">
        {offerings.map((item) => (
          <div key={item.title} className="col-12 col-md-4 px-4 py-3">
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "100%", maxWidth: "300px", height: "auto" }}
            />

            <Typography
              variant="h5"
              component="h2"
              sx={{
                color: "#424242",
                fontWeight: 400,
                fontSize: "1.5rem",
                mt: 3,
                mb: 2,
              }}
            >
              {item.title}
            </Typography>

            <Typography
              sx={{ color: "#666", fontSize: "1rem", lineHeight: 1.8 }}
            >
              {item.description}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hero;
