import { createRoot } from "react-dom/client";
import { AppRoutes } from "./app/Routes";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(<AppRoutes />);
