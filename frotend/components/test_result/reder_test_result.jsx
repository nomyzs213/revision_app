import {createRoot} from "react-dom/client";
import {StrictMode} from "react";
import TestResult from "./test_result.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <TestResult/>
    </StrictMode>
)