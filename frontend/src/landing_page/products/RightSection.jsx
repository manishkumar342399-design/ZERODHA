import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-5 order-2 order-md-1">
          <Typography
            variant="h4"
            component="h2"
            sx={{ color: "#424242", fontWeight: 400, mb: 2 }}
          >
            {productName}
          </Typography>

          <Typography
            sx={{ color: "#666", fontSize: "1.1rem", lineHeight: 1.8, mb: 3 }}
          >
            {productDescription}
          </Typography>

          {learnMore && (
            <Link
              href={learnMore}
              underline="none"
              sx={{ color: "#387ed1", fontSize: "1.05rem" }}
            >
              Learn More &#8594;
            </Link>
          )}
        </div>

        <div className="col-12 col-md-6 offset-md-1 order-1 order-md-2 mb-4 mb-md-0">
          <img
            src={imageURL}
            alt={productName}
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
