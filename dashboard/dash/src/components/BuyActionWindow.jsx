import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import api from "../utils/api";
import { fmt } from "../utils/format";

const BuyActionWindow = ({
  uid,
  mode = "BUY",
  defaultPrice = "",
  onClose,
  onSuccess,
}) => {
  const [qty, setQty] = useState("1");
  const [price, setPrice] = useState(String(defaultPrice));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isBuy = mode === "BUY";
  const q = Number(qty);
  const p = Number(price);
  const valid = Number.isInteger(q) && q >= 1 && p > 0;

  const submit = async () => {
    setSaving(true);
    setError("");
    try {
      await api.post("/newOrder", { name: uid, qty: q, price: p, mode });
      onSuccess(`${isBuy ? "Buy" : "Sell"} order placed for ${uid}`);
    } catch {
      setError("Could not place the order. Check that the backend is running.");
      setSaving(false);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle
        sx={{
          bgcolor: isBuy ? "primary.main" : "secondary.main",
          color: "#fff",
        }}
      >
        {isBuy ? "Buy" : "Sell"} {uid}
        <Typography variant="caption" display="block" sx={{ opacity: 0.85 }}>
          NSE · Regular
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="Qty."
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
            fullWidth
          />
          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: 0.05 } }}
            fullWidth
          />
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, justifyContent: "space-between" }}>
        <Typography variant="body2" color="text.secondary">
          Order value ₹{valid ? fmt(q * p) : "0.00"}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button onClick={onClose} color="inherit" variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={submit}
            variant="contained"
            color={isBuy ? "primary" : "secondary"}
            disabled={!valid || saving}
          >
            {isBuy ? "Buy" : "Sell"}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};

export default BuyActionWindow;
