import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export default function SectionTitle({ title, icon }) {
  return (
    <motion.div
      className="sectionTitle"
      variants={fadeUp(0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <h2 className="sectionTitle__h2">{title}</h2>
      <div className="sectionTitle__line" />
      {icon ? <div className="sectionTitle__icon">{icon}</div> : null}
    </motion.div>
  );
}
