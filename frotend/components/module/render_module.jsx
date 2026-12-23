import {createRoot} from "react-dom/client";
import {StrictMode} from "react";
import Module from "./module.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Module></Module>
    </StrictMode>
)