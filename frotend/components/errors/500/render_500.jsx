import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Error500 from "./500.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Error500 />
	</StrictMode>
)

