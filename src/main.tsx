import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import NoPayment from "./NoPayment.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NoPayment />
  </StrictMode>
);
