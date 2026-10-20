import React from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

function OpenAccount() {
  return (
    <div className="container text-center py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 mx-auto mb-4">
          <Typography
            variant="h4"
            className="fw-normal mb-3"
            style={{ color: "#424242" }}
          >
            Open a Zerodha account
          </Typography>
          <Typography variant="body1" className="text-muted fw-normal">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </Typography>
        </div>
        <div className="col-12 d-flex justify-content-center">
          <Button
            variant="contained"
            size="large"
            style={{
              backgroundColor: "#387ed1",
              padding: "12px 40px",
              fontSize: "1rem",
              textTransform: "none",
              borderRadius: "3px",
            }}
          >
            Sign up now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
