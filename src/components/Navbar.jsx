import { useEffect, useMemo, useState } from "react";
import { FaReact } from "react-icons/fa";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const items = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT ME" },
  { id: "skills", label: "SKILLS" },
  { id: "resume", label: "RESUME" },
  { id: "portfolio", label: "PORTFOLIO" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const ids = useMemo(() => items.map((i) => i.id), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0.1, 0.2, 0.35] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [ids]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <button
          className="brand"
          onClick={() => go("home")}
          aria-label="Go home"
        >
          <FaReact className="brand__icon" />
        </button>

        <nav className="nav__links" aria-label="Primary">
          {items.map((i) => (
            <button
              key={i.id}
              className={`nav__link ${active === i.id ? "is-active" : ""}`}
              onClick={() => go(i.id)}
            >
              {i.label}
              <span className="nav__underline" />
            </button>
          ))}
        </nav>

        <button
          className="nav__burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <HiOutlineMenuAlt3 />
        </button>
      </div>

      <div className={`drawer ${open ? "drawer--open" : ""}`}>
        <div className="container drawer__inner">
          {items.map((i) => (
            <button
              key={i.id}
              className={`drawer__link ${active === i.id ? "is-active" : ""}`}
              onClick={() => go(i.id)}
            >
              {i.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
