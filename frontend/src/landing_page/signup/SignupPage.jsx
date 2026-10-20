import React, { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import InputAdornment from "@mui/material/InputAdornment";

const BLUE = "#387ed1";

function SignupPage() {
  const [step, setStep] = useState("phone"); // "phone" | "otp"
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handlePhoneChange = (e) => {
    // digits only, max 10
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
    setError("");
  };

  const handleOtpChange = (e) => {
    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
    setError("");
  };

  const handleGetOtp = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    // TODO: call your backend to send the OTP
    setStep("otp");
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError("Enter the 6-digit OTP.");
      return;
    }
    // TODO: call your backend to verify the OTP
    console.log("Verified:", phone, otp);
  };

  const handleChangeNumber = () => {
    setStep("phone");
    setOtp("");
    setError("");
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      {/* Heading */}
      <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            color: "#424242",
            fontWeight: 400,
            fontSize: { xs: "1.6rem", md: "2.2rem" },
          }}
        >
          Open a free demat and trading account online
        </Typography>
        <Typography sx={{ color: "#666", mt: 1.5, fontSize: "1.1rem" }}>
          Start investing brokerage free and join a community of 1.6+ crore
          investors and traders
        </Typography>
      </Box>

      {/* Image + form */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
          gap: { xs: 4, md: 8 },
          alignItems: "center",
        }}
      >
        <Box
          component="img"
          src="/media/images/signup.png"
          alt="Zerodha account opening"
          sx={{ width: "100%", maxWidth: 600, mx: "auto" }}
        />

        <Box sx={{ maxWidth: 420, width: "100%", mx: "auto" }}>
          <Typography
            variant="h5"
            component="h2"
            sx={{ color: "#424242", fontWeight: 400, mb: 1 }}
          >
            Signup now
          </Typography>
          <Typography sx={{ color: "#666", mb: 3 }}>
            Or track your existing application
          </Typography>

          {step === "phone" ? (
            <Box component="form" onSubmit={handleGetOtp} noValidate>
              <TextField
                fullWidth
                autoFocus
                label="Your mobile number"
                value={phone}
                onChange={handlePhoneChange}
                error={Boolean(error)}
                helperText={error}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">+91</InputAdornment>
                    ),
                  },
                  htmlInput: { inputMode: "numeric" },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  mt: 3,
                  py: 1.4,
                  textTransform: "none",
                  fontSize: "1rem",
                  backgroundColor: BLUE,
                  boxShadow: "none",
                  "&:hover": { backgroundColor: "#2f6bb3", boxShadow: "none" },
                }}
              >
                Get OTP
              </Button>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleVerify} noValidate>
              <Typography sx={{ color: "#666", mb: 2 }}>
                We sent a 6-digit OTP to +91 {phone}.{" "}
                <Link
                  component="button"
                  type="button"
                  onClick={handleChangeNumber}
                  underline="hover"
                  sx={{ color: BLUE, verticalAlign: "baseline" }}
                >
                  Change
                </Link>
              </Typography>
              <TextField
                fullWidth
                autoFocus
                label="Enter OTP"
                value={otp}
                onChange={handleOtpChange}
                error={Boolean(error)}
                helperText={error}
                slotProps={{ htmlInput: { inputMode: "numeric" } }}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  mt: 3,
                  py: 1.4,
                  textTransform: "none",
                  fontSize: "1rem",
                  backgroundColor: BLUE,
                  boxShadow: "none",
                  "&:hover": { backgroundColor: "#2f6bb3", boxShadow: "none" },
                }}
              >
                Verify and continue
              </Button>
            </Box>
          )}

          <Typography
            sx={{
              color: "#9b9b9b",
              fontSize: "0.8rem",
              mt: 3,
              lineHeight: 1.7,
            }}
          >
            By proceeding, you agree to the{" "}
            <Link href="#" underline="hover" sx={{ color: BLUE }}>
              terms
            </Link>{" "}
            &amp;{" "}
            <Link href="#" underline="hover" sx={{ color: BLUE }}>
              privacy policy
            </Link>
            .
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}

export default SignupPage;
