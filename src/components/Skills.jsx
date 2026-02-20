import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { skills } from "../data";
import { FaTools } from "react-icons/fa";
import { fadeUp } from "./motion";

function SkillBar({ name, value }) {
  return (
    <div className="skill">
      <div className="skill__top">
        <span className="skill__name">{name}</span>
        <span className="skill__val">{value}%</span>
      </div>

      <div className="skill__track">
        <motion.div
          className="skill__fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle title="My Skills" icon={<FaTools />} />

        <motion.div
          className="skillsGrid"
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="skillsCol">
            <h3 className="subhead">FRONT END</h3>
            {skills.frontend.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>

          <div className="skillsCol">
            <h3 className="subhead">BACK END</h3>
            {skills.backend.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>

          <div className="skillsCol">
            <h3 className="subhead">DATABASES</h3>
            {skills.databases.map((s) => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
