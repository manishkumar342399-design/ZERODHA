import React from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

function NotFound() {
  return (
    <div className="container text-center py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 mx-auto mb-4">
          <Typography
            variant="h4"
            className="fw-normal mb-3"
            style={{ color: "#424242" }}
          >
            404 Not Found
          </Typography>
          <Typography variant="body1" className="text-muted fw-normal">
            Sorry, the page you are looking for doesn't exist.
          </Typography>
        </div>
        <div className="col-12 d-flex justify-content-center"></div>
      </div>
    </div>
  );
}

export default NotFound;
