import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Prototype } from "./prototype/Prototype";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		{window.location.pathname.replace(/\/$/, "") === "/design-system" ? (
			<App />
		) : (
			<Prototype />
		)}
	</StrictMode>,
);
