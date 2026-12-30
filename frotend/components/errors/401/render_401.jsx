import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Error401 from "./401.jsx"

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Error401 />
    </StrictMode>
)