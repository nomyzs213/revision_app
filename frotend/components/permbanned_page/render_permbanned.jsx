import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PermBannedPage from "./permbanned_page.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <PermBannedPage />
    </StrictMode>
)

