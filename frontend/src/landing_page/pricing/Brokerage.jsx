import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

const notes = [
  "Call & Trade and PMS auto-squareoff: Additional charges of ₹50 + GST per order.",
  "Digital contract notes will be sent via e-mail.",
  "Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.",
  "For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).",
  "For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower).",
  "If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.",
];

const headingLinkSx = {
  color: "#387ed1",
  fontSize: "1.25rem",
  fontWeight: 400,
};

function Brokerage() {
  return (
    <div className="container">
      <div className="row border-top mt-5 py-5">
        <div className="col-12 col-md-8 px-md-5 py-3">
          <Link href="#" underline="none" sx={headingLinkSx}>
            Brokerage Calculator
          </Link>

          <ul className="mt-3 ps-3">
            {notes.map((note) => (
              <li key={note}>
                <Typography
                  sx={{
                    color: "#666",
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    mb: 1.5,
                  }}
                >
                  {note}
                </Typography>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-12 col-md-4 px-md-5 py-3">
          <Link href="#" underline="none" sx={headingLinkSx}>
            List of Charges
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
