import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle.jsx";
import { site } from "../data";
import { FaInfo } from "react-icons/fa";
import { fadeUp } from "./motion";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle title="About Me" icon={<FaInfo />} />

        <div className="aboutGrid">
          <motion.div
            className="card"
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="card__h3">Front End Developer</h3>
            <p className="text">
              I am a third-year Information Technology student at the Royal
              University of Phnom Penh with a strong passion for web
              development. I am skilled in building responsive and user-friendly
              websites using modern technologies. I am eager to learn, improve
              my skills, and contribute to a professional working environment.
            </p>

            <div className="divider" />

            <h3 className="card__h3">Personal Information</h3>
            <ul className="infoList">
              <li>
                <span>Name</span>
                <b>{site.name}</b>
              </li>
              <li>
                <span>Address</span>
                <b>{site.address}</b>
              </li>
              <li>
                <span>Email</span>
                <b>{site.email}</b>
              </li>
              <li>
                <span>Contact No</span>
                <b>{site.phone}</b>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="orbCard"
            variants={fadeUp(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
          >
            <div className="orb" />
            <div className="orb__ring orb__ring--1" />
            <div className="orb__ring orb__ring--2" />

            {/* ORBITS */}
            <div className="orbit orbit--1">
              <div className="orb__badge">DEV</div>
            </div>

            <div className="orbit orbit--2">
              <div className="orb__badge">UI</div>
            </div>

            <div className="orbit orbit--3">
              <div className="orb__badge">API</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
