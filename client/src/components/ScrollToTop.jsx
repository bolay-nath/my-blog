import { useEffect } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Don't scroll if this is a forward/back navigation (browser history buttons)
    // unless it's a new page load
    const shouldSmoothScroll = navigationType !== "POP";

    // Use requestAnimationFrame to ensure DOM is ready
    const handleScroll = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: shouldSmoothScroll ? "smooth" : "auto",
      });
    };

    // Small delay to ensure page is rendered
    requestAnimationFrame(() => {
      handleScroll();
    });

    // Fallback timeout in case requestAnimationFrame doesn't work
    const timeoutId = setTimeout(handleScroll, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname, navigationType]);

  return null;
}
