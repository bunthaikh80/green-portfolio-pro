import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { resume } from "../data";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { fadeUp } from "./motion";

/* Timeline Item */
function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((it, idx) => (
        <motion.div
          className="tlItem"
          key={idx}
          variants={fadeUp(idx * 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <div className="tlDot" />

          <div className="tlCard">
            {/* Title + Place */}
            <div className="tlTitle">
              <b>{it.title}</b> <span className="muted">— {it.place}</span>
            </div>

            {/* Description (support array or text) */}
            {Array.isArray(it.desc) ? (
              <ul className="tlList">
                {it.desc.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            ) : (
              <p className="tlDesc">{it.desc}</p>
            )}

            {/* Years */}
            <div className="tlYears">{it.years}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* Main Resume Component */
export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionTitle title="My Resume" icon={<FaBriefcase />} />

        <div className="resumeGrid">
          {/* EXPERIENCE */}
          <motion.div
            className="resumeCol"
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="resumeHead">
              <h3>EXPERIENCE</h3>
              <span className="resumeIcon">
                <FaBriefcase />
              </span>
            </div>

            <Timeline items={resume.experience} />
          </motion.div>

          {/* EDUCATION */}
          <motion.div
            className="resumeCol"
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="resumeHead">
              <h3>EDUCATION</h3>
              <span className="resumeIcon">
                <FaGraduationCap />
              </span>
            </div>

            <Timeline items={resume.education} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
