import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ChooseTest from "./choose_test.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChooseTest />
  </StrictMode>
);