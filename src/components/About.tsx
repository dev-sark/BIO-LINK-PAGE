import { motion } from 'motion/react';

const stats = [
  { num: '3M+', label: 'Customers served by APIs I built' },
  { num: '6+', label: 'Production systems shipped' },
  { num: 'Java', label: 'Spring Boot core stack' },
  { num: 'Full-Stack', label: 'Backend + React frontends' },
];

export function About() {
  return (
    <section className="section" id="about">
      <motion.div
        className="wrap"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">// About</p>
        <div className="about-grid">
          <div>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              I turn complex requirements into reliable systems.
            </h2>
            <p className="about-lead">
              I'm Darko Sarkodie Emmanuel — a backend and full-stack engineer who builds
              production software that holds up under real traffic.
            </p>
            <p className="about-body">
              Most of my work lives in <strong>Java and Spring Boot</strong>: secure banking
              APIs, payment services, and workflow platforms — with JWT and HMAC security,
              role-based access control, and audit trails baked in. I've diagnosed and fixed
              live production incidents (connection-pool exhaustion, concurrency bugs, N+1
              queries) rather than just shipping features.
            </p>
            <p className="about-body">
              On the frontend I build clean, responsive <strong>React</strong> interfaces, so I
              can design and deliver a product end-to-end — from database schema to deployed UI.
            </p>
          </div>

          <div className="stat-grid">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="stat"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stat-num gradient-text">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
