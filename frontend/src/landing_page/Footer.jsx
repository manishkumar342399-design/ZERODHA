import React from "react";
import { Link as RouterLink } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import IconButton from "@mui/material/IconButton";

const socials = [
  {
    label: "Twitter",
    href: "https://twitter.com/zerodhaonline",
    icon: "fa-brands fa-x-twitter",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/zerodha.social",
    icon: "fa-brands fa-facebook-f",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/zerodhaonline",
    icon: "fa-brands fa-instagram",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/zerodha",
    icon: "fa-brands fa-linkedin-in",
  },
  {
    label: "Telegram",
    href: "https://t.me/zerodhaonline",
    icon: "fa-brands fa-telegram",
  },
];

// `to` = internal route, `href` = external/placeholder link
const columns = [
  {
    title: "Company",
    links: [
      { text: "About", to: "/about" },
      { text: "Products", to: "/products" },
      { text: "Pricing", to: "/pricing" },
      { text: "Referral programme", href: "#" },
      { text: "Careers", href: "#" },
      { text: "Zerodha.tech", href: "#" },
      { text: "Press & media", href: "#" },
      { text: "Zerodha cares (CSR)", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { text: "Contact", to: "/support" },
      { text: "Support portal", to: "/support" },
      { text: "Z-Connect blog", href: "#" },
      { text: "List of charges", to: "/pricing" },
      { text: "Downloads & resources", href: "#" },
    ],
  },
  {
    title: "Account",
    links: [
      { text: "Open an account", to: "/signup" },
      { text: "Fund transfer", href: "#" },
      { text: "60 days challenge", href: "#" },
    ],
  },
];

const linkSx = {
  color: "#666",
  fontSize: "0.95rem",
  lineHeight: 2.1,
  "&:hover": { color: "#387ed1" },
};

const legalSx = {
  color: "#9b9b9b",
  fontSize: "0.8rem",
  lineHeight: 1.8,
  mb: 2,
};

function Footer() {
  return (
    <div
      className="container-fluid border-top mt-5"
      style={{ backgroundColor: "rgb(250,250,250)" }}
    >
      <div className="container py-5">
        <div className="row">
          {/* Brand + socials */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <img
              src="/media/images/logo.svg"
              alt="Zerodha logo"
              style={{ width: "50%", maxWidth: "160px" }}
            />

            <Typography
              sx={{ color: "#666", fontSize: "0.95rem", mt: 2, mb: 2 }}
            >
              &copy; 2010 - 2014, Not Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </Typography>

            <div className="d-flex flex-wrap gap-1">
              {socials.map(({ label, href, icon }) => (
                <IconButton
                  key={label}
                  component="a"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  sx={{
                    color: "#666",
                    width: 40,
                    height: 40,
                    "&:hover": { color: "#387ed1" },
                  }}
                >
                  <i className={icon} style={{ fontSize: "1.1rem" }}></i>
                </IconButton>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="col-6 col-md-6 col-lg-3 mb-4">
              <Typography
                variant="h6"
                component="p"
                sx={{ color: "#424242", fontSize: "1.1rem", mb: 1 }}
              >
                {col.title}
              </Typography>

              <div className="d-flex flex-column">
                {col.links.map((link) =>
                  link.to ? (
                    <Link
                      key={link.text}
                      component={RouterLink}
                      to={link.to}
                      underline="none"
                      sx={linkSx}
                    >
                      {link.text}
                    </Link>
                  ) : (
                    <Link
                      key={link.text}
                      href={link.href}
                      underline="none"
                      sx={linkSx}
                    >
                      {link.text}
                    </Link>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Legal text */}
        <div className="mt-4 pt-4 border-top">
          <Typography sx={legalSx}>
            Zerodha Broking Ltd.: Member of NSE &amp; BSE - SEBI Registration
            no.: INZ000031633 CDSL: Depository services through Zerodha
            Securities Pvt. Ltd. - SEBI Registration no.: IN-DP-100-2015
            Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 -
            SEBI Registration no.: INZ000038238 Registered Address: Zerodha
            Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence
            Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka,
            India. For any complaints pertaining to securities broking please
            write to complaints@zerodha.com, for DP related to dp@zerodha.com.
            Please ensure you carefully read the Risk Disclosure Document as
            prescribed by SEBI | ICF
          </Typography>

          <Typography sx={legalSx}>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </Typography>

          <Typography sx={legalSx}>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </Typography>

          <Typography sx={legalSx}>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transaction directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket{" "}
            <Link
              component={RouterLink}
              to="/support"
              underline="none"
              sx={{ color: "#387ed1" }}
            >
              here
            </Link>
            .
          </Typography>
        </div>
      </div>
    </div>
  );
}

export default Footer;
