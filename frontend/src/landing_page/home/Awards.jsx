import React from "react";
import Typography from "@mui/material/Typography";
function Awards() {
  return (
    <>
      <div className="container-fluid">
        <div className="container ">
          <div className="row">
            <div className="col-lg-6 col-sm-12 p-5  my-5">
              <img
                src="media/images/largestBroker.svg"
                alt=""
                className="img-fluid"
              />
            </div>
            <div className="col-lg-6 col-sm-12 p-5 my-5">
              <Typography variant="h6" gutterBottom>
                Largest stock broker in India.
              </Typography>

              <Typography variant="body2" gutterBottom className="mb-5">
                2+ million Zerodha clients contribute to over 15% of all retail
                order volumes in India daily by trading and investing in:
              </Typography>

              <div className="row">
                <div className="col-6 ">
                  <ul>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Future and Options
                      </Typography>
                    </li>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Commodity derivaties
                      </Typography>
                    </li>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Currency derivatives
                      </Typography>
                    </li>
                  </ul>
                </div>
                <div className="col-6  ">
                  <ul>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Stocks & IPOs
                      </Typography>
                    </li>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Direct mutual funds
                      </Typography>
                    </li>
                    <li>
                      <Typography variant="body1" gutterBottom>
                        Bonds and Govt. Securities
                      </Typography>
                    </li>
                  </ul>
                </div>
              </div>
              <img
                src="media/images/pressLogos.png"
                alt=""
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Awards;
