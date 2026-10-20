import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

const bodyStyle = {
  color: "#666",
  fontSize: "1.15rem",
  lineHeight: 1.8,
  mb: 3,
};

function Hero() {
  return (
    <>
      {/* Heading */}
      <div className="container py-5">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-10">
            <Typography
              variant="h4"
              component="h1"
              sx={{
                color: "#424242",
                fontWeight: 400,
                lineHeight: 1.5,
                fontSize: { xs: "1.4rem", md: "2rem" },
              }}
            >
              We pioneered the discount broking model in India.
              <br />
              Now, we are breaking ground with our technology.
            </Typography>
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container border-top py-5">
        <div className="row">
          <div className="col-12 col-md-6 px-md-5 py-3">
            <Typography sx={bodyStyle}>
              We kick-started operations on the 15th of August, 2010 with the
              goal of breaking all barriers that traders and investors face in
              India in terms of cost, support, and technology. We named the
              company Zerodha, a combination of Zero and "Rodha", the Sanskrit
              word for barrier.
            </Typography>

            <Typography sx={bodyStyle}>
              Today, our disruptive pricing models and in-house technology have
              made us the biggest stock broker in India.
            </Typography>

            <Typography sx={bodyStyle}>
              Over 1+ Crore clients place millions of orders every day through
              our powerful ecosystem of investment platforms, contributing over
              15% of all Indian retail trading volumes.
            </Typography>
          </div>

          <div className="col-12 col-md-6 px-md-5 py-3">
            <Typography sx={bodyStyle}>
              In addition, we run a number of popular open online educational
              and community initiatives to empower retail traders and investors.
            </Typography>

            <Typography sx={bodyStyle}>
              <Link href="#" underline="none" sx={{ color: "#387ed1" }}>
                Rainmatter
              </Link>
              , our fintech fund and incubator, has invested in several fintech
              startups with the goal of growing the Indian capital markets.
            </Typography>

            <Typography sx={bodyStyle}>
              And yet, we are always up to something new every day. Catch up on
              the latest updates on our{" "}
              <Link href="#" underline="none" sx={{ color: "#387ed1" }}>
                blog
              </Link>{" "}
              or see what the media is saying about us.
            </Typography>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
