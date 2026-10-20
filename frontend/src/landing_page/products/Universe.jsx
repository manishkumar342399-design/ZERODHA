import React from "react";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const partners = [
  {
    logo: "/media/images/smallcaseLogo.png",
    name: "smallcase",
    description: "Thematic investment platform",
  },
  {
    logo: "/media/images/streakLogo.png",
    name: "Streak",
    description: "Algo & strategy platform",
  },
  {
    logo: "/media/images/sensibullLogo.svg",
    name: "Sensibull",
    description: "Options trading platform",
  },
  {
    logo: "/media/images/zerodhaFundhouse.png",
    name: "Zerodha Fund House",
    description: "Asset management",
  },
  {
    logo: "/media/images/goldenpiLogo.png",
    name: "GoldenPi",
    description: "Bonds trading platform",
  },
  {
    logo: "/media/images/dittoLogo.png",
    name: "Ditto",
    description: "Insurance",
  },
];

function Universe() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-lg-8">
          <Typography
            variant="h4"
            component="h2"
            sx={{
              color: "#424242",
              fontWeight: 400,
              fontSize: { xs: "1.6rem", md: "2rem" },
              mb: 2,
            }}
          >
            The Zerodha Universe
          </Typography>

          <Typography
            sx={{ color: "#666", fontSize: "1.1rem", lineHeight: 1.8 }}
          >
            Extend your trading and investment experience even further with our
            partner platforms
          </Typography>
        </div>
      </div>

      <div className="row text-center mt-4">
        {partners.map((partner) => (
          <div key={partner.name} className="col-12 col-sm-6 col-lg-4 p-4">
            <img
              src={partner.logo}
              alt={partner.name}
              style={{ height: "48px", maxWidth: "100%", objectFit: "contain" }}
            />
            <Typography sx={{ color: "#666", fontSize: "0.95rem", mt: 2 }}>
              {partner.description}
            </Typography>
          </div>
        ))}
      </div>

      <div className="row justify-content-center text-center mt-4">
        <div className="col-12">
          <Button
            variant="contained"
            size="large"
            href="/signup"
            sx={{
              backgroundColor: "#387ed1",
              padding: "12px 40px",
              fontSize: "1rem",
              textTransform: "none",
              borderRadius: "3px",
              boxShadow: "none",
              "&:hover": { backgroundColor: "#2f6cb5", boxShadow: "none" },
            }}
          >
            Signup Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
