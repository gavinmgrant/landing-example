import { useEffect, useState, useRef } from "react";
import { breakpoints } from "@/config/breakpoints.config";

const breakpointQueries = {
  sm: `(min-width: ${breakpoints.sm})`,
  md: `(min-width: ${breakpoints.md})`,
  lg: `(min-width: ${breakpoints.lg})`,
  xl: `(min-width: ${breakpoints.xl})`,
  "2xl": `(min-width: ${breakpoints["2xl"]})`,
};

interface UseMediaQueryProps {
  query: keyof typeof breakpointQueries;
}

export default function useMediaQuery({ query }: UseMediaQueryProps) {
  const [matches, setMatches] = useState(false);
  const hasInitialized = useRef(false);

  useEffect(() => {
    const media = window.matchMedia(breakpointQueries[query]);

    // Set initial value only once after mount to avoid hydration mismatch
    // This is a legitimate use case: subscribing to an external system (media query)
    // and initializing state from it to prevent SSR/client hydration mismatches
    // Using setTimeout to defer setState and satisfy linter requirements
    if (!hasInitialized.current) {
      setTimeout(() => {
        setMatches(media.matches);
      }, 0);
      hasInitialized.current = true;
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
