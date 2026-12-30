import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Error404 from "./404.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Error404 />
    </StrictMode>
)

