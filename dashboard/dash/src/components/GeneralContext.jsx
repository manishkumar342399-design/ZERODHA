import { createContext, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = createContext({
  openOrderWindow: () => {},
  closeOrderWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [order, setOrder] = useState(null); // { uid, mode, price }
  const [toast, setToast] = useState("");

  const openOrderWindow = (uid, mode = "BUY", price = "") =>
    setOrder({ uid, mode, price });
  const closeOrderWindow = () => setOrder(null);

  return (
    <GeneralContext.Provider value={{ openOrderWindow, closeOrderWindow }}>
      {children}

      {order && (
        <BuyActionWindow
          uid={order.uid}
          mode={order.mode}
          defaultPrice={order.price}
          onClose={closeOrderWindow}
          onSuccess={(message) => {
            setToast(message);
            closeOrderWindow();
          }}
        />
      )}

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3000}
        onClose={() => setToast("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setToast("")}>
          {toast}
        </Alert>
      </Snackbar>
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
