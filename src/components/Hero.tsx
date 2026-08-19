import imgEllipse1 from "figma:asset/918d3fcc78b7514dbdf3e803e9545ba8b41b4df0.png";
import { motion } from 'motion/react';
import { ArrowDown, Mail } from 'lucide-react';

const stack = ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'AWS', 'Spring Security'];

export function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <motion.span
          className="status-chip"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="status-dot" />
          Available for backend &amp; full-stack work
        </motion.span>

        <motion.img
          src={imgEllipse1}
          alt="Darko Sarkodie Emmanuel"
          className="hero-avatar"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        />

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Darko Sarkodie Emmanuel
          <br />
          <span className="gradient-text">Backend &amp; Full-Stack Engineer</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I build secure, scalable systems end-to-end — from production banking backends in
          Java and Spring Boot serving millions, to modern React frontends. Focused on clean
          architecture, reliability, and performance under real traffic.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a href="#projects" className="btn btn-primary">
            View my work
            <ArrowDown size={16} />
          </a>
          <a href="mailto:sarkcess2004vs@gmail.com" className="btn btn-ghost">
            <Mail size={16} />
            Get in touch
          </a>
        </motion.div>

        <motion.div
          className="tech-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {stack.map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </motion.div>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <span className="scroll-dot" />
        </motion.div>
      </motion.div>
    </section>
  );
}
