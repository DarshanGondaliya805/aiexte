import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// ✅ IMPORT THIS
import { CartProvider } from "./components/userside/cart/CartContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      {/* ✅ WRAP HERE */}
      <CartProvider>
        <ToastContainer
          position="top-right"
          autoClose={3000}
        />
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);