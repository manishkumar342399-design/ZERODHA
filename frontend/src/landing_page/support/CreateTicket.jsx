import React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import BarChartIcon from "@mui/icons-material/BarChart";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";
import DonutLargeIcon from "@mui/icons-material/DonutLarge";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";

const topics = [
  {
    title: "Account opening",
    Icon: AddCircleOutlinedIcon,
    links: [
      "Online Account Opening",
      "Offline Account Opening",
      "Company, Partnership and HUF Account Opening",
      "NRI Account Opening",
      "Charges at Zerodha",
      "Zerodha IDFC FIRST Bank 3-in-1 Account",
      "Getting Started",
    ],
  },
  {
    title: "Your Zerodha Account",
    Icon: PeopleOutlinedIcon,
    links: [
      "Login Credentials",
      "Account Modification and Segment Addition",
      "DP ID and bank details",
      "Your Profile",
      "Transfer and conversion of shares",
    ],
  },
  {
    title: "Trading and Markets",
    Icon: BarChartIcon,
    links: [
      "Margin/leverage, Product and Order types",
      "Kite Web and Mobile",
      "Trading FAQs",
      "Corporate Actions",
      "Sentinel",
      "Pi and other platforms",
      "Stockreports+",
      "GTT",
    ],
  },
  {
    title: "Funds",
    Icon: VolunteerActivismOutlinedIcon,
    links: [
      "Adding Funds",
      "Fund Withdrawal",
      "eMandates",
      "Adding Bank Accounts",
    ],
  },
  {
    title: "Console",
    Icon: DonutLargeIcon,
    links: [
      "Reports",
      "Ledger",
      "Portfolio",
      "60 Days Challenge",
      "IPO",
      "Referral Program",
    ],
  },
  {
    title: "Coin",
    Icon: CircleOutlinedIcon,
    links: [
      "Understanding Mutual Funds",
      "About Coin",
      "Buying and Selling through Coin",
      "Starting an SIP",
      "Managing your Portfolio",
      "Coin App",
      "Moving to Coin",
      "Government Securities",
    ],
  },
];

function CreateTicket() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center text-center mb-4">
        <div className="col-12 col-lg-8">
          <Typography
            variant="h4"
            component="h2"
            sx={{
              color: "#424242",
              fontWeight: 400,
              fontSize: { xs: "1.4rem", md: "2rem" },
            }}
          >
            To create a ticket, select a relevant topic
          </Typography>
        </div>
      </div>

      <div className="row">
        {topics.map(({ title, Icon, links }) => (
          <div key={title} className="col-12 col-md-6 col-lg-4 px-4 py-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Icon sx={{ color: "#387ed1" }} />
              <Typography
                variant="h6"
                component="h3"
                sx={{ color: "#424242", fontWeight: 400, fontSize: "1.25rem" }}
              >
                {title}
              </Typography>
            </div>

            <div className="d-flex flex-column">
              {links.map((text) => (
                <Link
                  key={text}
                  href="#"
                  underline="none"
                  sx={{
                    color: "#387ed1",
                    fontSize: "1rem",
                    lineHeight: 2.1,
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  {text}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
