import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

const linkStyle = { color: "#387ed1", fontSize: "1.05rem" };

function LeftSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
  tryDemo,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <img
            src={imageURL}
            alt={productName}
            style={{ width: "100%", height: "auto" }}
          />
        </div>

        <div className="col-12 col-md-5 offset-md-1">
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

          {(tryDemo || learnMore) && (
            <div className="d-flex flex-wrap gap-4 mb-3">
              {tryDemo && (
                <Link href={tryDemo} underline="none" sx={linkStyle}>
                  Try demo &#8594;
                </Link>
              )}
              {learnMore && (
                <Link href={learnMore} underline="none" sx={linkStyle}>
                  Learn More &#8594;
                </Link>
              )}
            </div>
          )}

          {(googlePlay || appStore) && (
            <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
              {googlePlay && (
                <a href={googlePlay}>
                  <img
                    src="/media/images/googlePlayBadge.svg"
                    alt="Get it on Google Play"
                    style={{ height: "44px" }}
                  />
                </a>
              )}
              {appStore && (
                <a href={appStore}>
                  <img
                    src="/media/images/app-store-badge.png"
                    alt="Download on the App Store"
                    style={{ height: "44px" }}
                  />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
