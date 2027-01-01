import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Error400 from "./400.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Error400 />
	</StrictMode>
)

