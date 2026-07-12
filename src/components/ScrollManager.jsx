import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On route change: jump to the top of the new page. If the URL carries a
 * hash (e.g. navigating to /#work from a project page), smooth-scroll to
 * that section instead, via Lenis when it's running.
 */
export default function ScrollManager({ lenisRef }) {
  const location = useLocation();

  useEffect(() => {
    const lenis = lenisRef.current;
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        if (lenis) lenis.scrollTo(el);
        else el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key, lenisRef]);

  return null;
}
