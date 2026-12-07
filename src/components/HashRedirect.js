import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../utils/scroll";

// Scrolls to the section named by the URL hash, including after a legacy
// route (/project, /about, ...) redirects to "/#<id>".
function HashRedirect() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  }, [hash]);

  return null;
}

export default HashRedirect;
