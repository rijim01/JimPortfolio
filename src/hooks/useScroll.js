import { useEffect, useState } from "react";

/* Tracks whether the page is scrolled past 600px and which section[id] is in view. */
export default function useScroll() {
  const [scrolledPast, setScrolledPast] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    function handleScroll() {
      let current = "";

      document.querySelectorAll("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = section.id;
        }
      });

      setScrolledPast(window.scrollY > 600);
      setActiveSection(current);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { scrolledPast, activeSection };
}
