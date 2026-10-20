import React from "react";
function Education() {
  return (
    <>
      <div className="container-fluid mt-5">
        <div className="container">
          <div className="row">
            <div className="col-6">
              <img
                src="media/images/education.svg"
                alt=""
                className="img-fluid"
              />
            </div>
            {/* <div className="col-2"></div> */}
            <div className="col-6 mb-5 ">
              <h1 className="">Free and open market education</h1>
              <p>
                Varsity, the largest online stock market education book in the
                world covering everything from the basics to advanced trading.
              </p>
              <a href="" style={{ textDecoration: "none" }}>
                Versity&rarr;
              </a>
              <p>
                TradingQ&A, the most active treading and investment community in
                India for all your market realted queries.
              </p>
              <a href="" style={{ textDecoration: "none" }}>
                TradingQ&A &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
