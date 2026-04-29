import { createRoot } from "react-dom/client";
import { AppRoutes } from "./app/Routes";
import "./styles/index.css";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

if (window.location.hash) {
  window.history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search,
  );
}

const jumpToTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
};

jumpToTop();
window.addEventListener("DOMContentLoaded", jumpToTop, { once: true });
window.onload = () => window.scrollTo(0, 0);

createRoot(document.getElementById("root")!).render(<AppRoutes />);
