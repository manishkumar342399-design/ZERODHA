import React from "react";
import Button from "@mui/material/Button";

import Typography from "@mui/material/Typography";

function Hero() {
  return (
    // homepage
    <div className="Container-fluid">
      <div className="container">
        <div className="row ">
          <div className="col-12">
            <img
              src="media/images/homeHero.png"
              alt=" homepageimage"
              className="img-fluid "
            />
          </div>
          <br />
          &nbsp; &nbsp; &nbsp;
          <div className="col-sm-12 my-4 ">
            <Typography
              variant="h4"
              gutterBottom
              className=" text-sm-center  text-lg-center "
            >
              Invest in everything
            </Typography>
            <Typography
              variant="body2"
              gutterBottom
              className="text-sm-center text-lg-center "
            >
              Online platform to invest in stocks, derivatives, mutual funds,
              and more.
            </Typography>
          </div>
          <div className="col justify-content-center d-flex">
            <Button variant="contained" className=" ">
              Signup Now
            </Button>
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
}

export default Hero;
