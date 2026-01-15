import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function ScrollUp() {
  const { pathname } = useLocation();
  const isNavigationControlled = useRef(false);
  const prevPath = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      isNavigationControlled.current = true; 
    };

    window.addEventListener("popstate", handlePopState);
    
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!isNavigationControlled.current) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "instant" }); 
      });
    }

    isNavigationControlled.current = false; 
    prevPath.current = pathname;
  }, [pathname]);

  return null;
}

export default ScrollUp;
