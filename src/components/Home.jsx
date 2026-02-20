import { motion } from "framer-motion";
import ParticleNetwork from "./ParticleNetwork.jsx";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import { site } from "../data";
import { fadeUp, stagger } from "./motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function Home() {
  // ✅ typing effect must be here (NOT inside JSX)
  const [text] = useTypewriter({
    words: ["Hello, I’m"],
    loop: false,
    typeSpeed: 70,
  });

  return (
    <section id="home" className="hero">
      <ParticleNetwork density={90} />

      <motion.div
        className="container hero__inner"
        variants={stagger(0.12)}
        initial="hidden"
        animate="show"
      >
        {/* ✅ show typed text here */}
        <motion.p className="hero__kicker" variants={fadeUp(0)}>
          {text}
          <Cursor cursorStyle="|" />
        </motion.p>

        <motion.h1 className="hero__title" variants={fadeUp(0.05)}>
          {/* NAME */}
          <motion.span
            className="glow"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ display: "inline-block" }}
          >
            {site.name}.
          </motion.span>

          <br />

          {/* ROLE */}
          <motion.span
            className="mutedTitle"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
            style={{ display: "inline-block" }}
          >
            {site.role}
          </motion.span>
        </motion.h1>

        <motion.div className="hero__actions" variants={fadeUp(0.1)}>
          <a className="btn" href="#contact">
            Hire Me
          </a>
          <a className="btn btn--ghost" href="#resume">
            Download Resume
          </a>
        </motion.div>

        <motion.div className="hero__socials" variants={fadeUp(0.15)}>
          <a
            className="icon"
            href="https://www.linkedin.com/in/sami-tambunthai-1a25503b1/"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a
            className="icon"
            href="https://web.facebook.com/bun.thai.541266"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a className="icon" href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a
            className="icon"
            href="https://www.instagram.com/kathaiboybun/"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
