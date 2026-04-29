import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

/** Forces scroll to (0, 0) on every route change.
 *  - Disables browser scroll restoration so it can never re-apply a saved offset.
 *  - Runs in a layout effect (before paint) to avoid any flicker.
 *  - Uses instant scroll, ignoring the global `scroll-behavior: smooth` CSS rule. */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}
