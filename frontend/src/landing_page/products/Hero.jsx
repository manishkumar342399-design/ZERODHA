import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="row justify-content-center text-center pt-5">
        <div className="col-12 col-lg-8 py-4">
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
            Technology
          </Typography>

          <Typography
            variant="h6"
            component="h2"
            sx={{
              color: "#666",
              fontWeight: 400,
              fontSize: { xs: "1.1rem", md: "1.4rem" },
              mb: 3,
            }}
          >
            Sleek, modern and intuitive trading platforms
          </Typography>

          <Typography sx={{ color: "#666", fontSize: "1.1rem" }}>
            Check our{" "}
            <Link href="#" underline="none" sx={{ color: "#387ed1" }}>
              investment offerings &#8594;
            </Link>
          </Typography>
        </div>
      </div>
    </div>
  );
}

export default Hero;
