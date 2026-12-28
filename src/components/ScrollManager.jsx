import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
export default function ScrollManager() {
  const { hash, key } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [key, hash]);
  return null;
}
