import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AdminPanel from "../admin_panel/admin_panel.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AdminPanel />
  </StrictMode>,
);
