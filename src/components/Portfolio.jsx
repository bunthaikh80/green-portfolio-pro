import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { portfolioItems } from "../data";
import { FaThLarge } from "react-icons/fa";
import { fadeUp } from "./motion";

const tabs = [
  { key: "all", label: "ALL" },
  { key: "development", label: "DEVELOPMENT" },
  { key: "design", label: "DESIGN" },
];

export default function Portfolio() {
  const [tab, setTab] = useState("all");

  const items = useMemo(() => {
    if (tab === "all") return portfolioItems;
    return portfolioItems.filter((x) => x.type === tab);
  }, [tab]);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <SectionTitle title="My Portfolio" icon={<FaThLarge />} />

        <motion.div
          className="tabs"
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`tab ${tab === t.key ? "tab--active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="gallery"
          variants={fadeUp(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <AnimatePresence mode="popLayout">
            {items.map((p) => (
              <motion.article
                className="shot"
                key={p.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -2 }}
              >
                <img src={p.img} alt={p.title} loading="lazy" />
                <div className="shot__overlay">
                  <div className="shot__title">{p.title}</div>
                  <div className="shot__type">{p.type.toUpperCase()}</div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
