import React from "react";

function Pricing() {
  return (
    <>
      <div className="container-fluid mt-5">
        <div className="container">
          <div className="row">
            <div className="col-4 mb-5 ">
              <h1 className="">Unbeatable pricing</h1>
              <p>
                We pioneered the concept of discount broking and price
                transparency in India. Flat fees and no hidden charges.
              </p>
              <a href="" style={{ textDecoration: "none" }}>
                See pricing &rarr;
              </a>
            </div>
            <div className="col-2"></div>
            <div className="col-6">
              <div className="row">
                <div className="col text-center border">
                  <h1>&#8377;0</h1>
                  <p>Free equity delivery and direct mutual funds</p>
                </div>
                <div className="col text-center border">
                  <h1>&#8377;20</h1>
                  <p>Intraday and F&O</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pricing;
