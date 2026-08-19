import { motion } from 'motion/react';
import { Server, Shield, Code2, Database, Cloud, GitBranch } from 'lucide-react';

const skills = [
  {
    icon: Server,
    title: "Backend Engineering",
    description: "Production APIs and services that scale",
    items: ["Java 17 / 21", "Spring Boot 3", "Spring Data JPA", "Hibernate", "REST APIs"],
  },
  {
    icon: Shield,
    title: "Security & Auth",
    description: "Hardened, audit-ready systems",
    items: ["Spring Security", "JWT sessions", "HMAC-SHA256 signing", "RBAC", "Rate limiting"],
  },
  {
    icon: Database,
    title: "Data & Persistence",
    description: "Modeling and query performance",
    items: ["PostgreSQL", "MySQL", "JPA entity graphs", "Reconciliation", "Audit trails"],
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Responsive, modern web UIs",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Ship and run in the cloud",
    items: ["AWS", "Google Cloud (GCP)", "Docker", "Vercel", "CI/CD"],
  },
  {
    icon: GitBranch,
    title: "Tooling & Practice",
    description: "How I build and collaborate",
    items: ["Git", "Maven", "Async processing", "Claude API", "Debugging in prod"],
  },
];

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <motion.div
          className="center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <p className="eyebrow">// Toolbox</p>
          <h2 className="section-title">Skills &amp; Expertise</h2>
          <p className="section-sub">
            The stack I reach for to design, build, secure, and ship end-to-end.
          </p>
        </motion.div>

        <div className="grid grid-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                className="card"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="skill-icon">
                  <Icon size={22} />
                </div>
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-desc">{skill.description}</p>
                <ul className="skill-list">
                  {skill.items.map((item) => (
                    <li key={item} className="skill-item">{item}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
