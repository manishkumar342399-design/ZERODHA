import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

const bodyStyle = {
  color: "#666",
  fontSize: "1.15rem",
  lineHeight: 1.8,
  mb: 3,
};

const linkStyle = { color: "#387ed1" };

function Team() {
  return (
    <>
      {/* Heading */}
      <div className="container py-5">
        <div className="row border-top">
          <Typography
            variant="h4"
            component="h1"
            sx={{
              color: "#424242",
              fontWeight: 400,
              textAlign: "center",
              mt: 5,
              fontSize: { xs: "1.6rem", md: "2rem" },
            }}
          >
            People
          </Typography>
        </div>
      </div>

      {/* Profile */}
      <div className="container pb-5">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 px-md-5 py-3 text-center">
            <img
              src="/media/images/1000083487.png"
              alt="Manish Kumar Yadav"
              style={{
                borderRadius: "50%",
                width: "100%",
                maxWidth: "300px",
                aspectRatio: "1 / 1",
                objectFit: "cover",
              }}
            />
            <Typography
              variant="h5"
              component="h2"
              sx={{ color: "#424242", mt: 4, mb: 0.5 }}
            >
              Manish Kumar Yadav
            </Typography>
            <Typography sx={{ color: "#666", fontSize: "1rem" }}>
              Founder, CEO
            </Typography>
          </div>

          <div className="col-12 col-md-6 px-md-5 py-3">
            <Typography sx={bodyStyle}>
              Manish bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </Typography>

            <Typography sx={bodyStyle}>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </Typography>

            <Typography sx={bodyStyle}>
              Playing basketball is his zen.
            </Typography>

            <Typography sx={bodyStyle}>
              Connect on{" "}
              <Link href="#" underline="none" sx={linkStyle}>
                Homepage
              </Link>{" "}
              /{" "}
              <Link href="#" underline="none" sx={linkStyle}>
                TradingQnA
              </Link>{" "}
              /{" "}
              <Link href="#" underline="none" sx={linkStyle}>
                Twitter
              </Link>
            </Typography>
          </div>
        </div>
      </div>
    </>
  );
}

export default Team;
