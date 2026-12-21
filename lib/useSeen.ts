import { useEffect, useRef, useState } from "react";

/** Turns true the first time the element is visible, at load or after scrolling. Pairs with paused CSS animations. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setSeen(true);
    }, {
      threshold: 0.15,
      // Everything above the screen counts as visible, so a fast scroll or a refresh lower down leaves nothing hidden.
      rootMargin: "1000000px 0px 0px 0px",
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, seen] as const;
}
