import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
};

const projects: Project[] = [
  {
    title: "Divine Favor Hospital System",
    description:
      "A full-stack hospital management platform built to modernize hospital operations end-to-end — patient records, staff workflows, and administrative processes in one cohesive system. Designed and built both the frontend and backend independently, from data modeling to deployment.",
    tags: ["Full Stack", "React", "Spring Boot", "Healthcare"],
    link: "https://divine-favor-hospital-frontend-pk7h.vercel.app/",
  },
  {
    title: "Church Member Management System",
    description:
      "A full-stack platform giving church administrators a clean, centralized dashboard to monitor and manage member data — replacing scattered records with a single reliable source of truth. Designed the database and built both frontend and backend on Java Spring Boot.",
    tags: ["Full Stack", "Java", "Spring Boot", "PostgreSQL", "React"],
    link: "https://church-project-phi.vercel.app/dashboard",
  },
  {
    title: "GCB Name Query Service",
    description:
      "A production banking API serving 3M+ customers, resolving names and accounts across multiple payment rails (core banking, MTN MoMo, G-Money, virtual accounts) via live GHIPSS integration. Designed a per-institution strategy pattern, dual-layer HMAC/API-key auth with zero-downtime rotation, and a reconciliation scheduler with full audit trails.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "AWS", "HMAC-SHA256"],
  },
  {
    title: "GCB QR Closed-Loop Payment Service",
    description:
      "A production banking backend powering QR-based closed-loop payments across mobile, USSD, and web. Owned the security, integration, and reporting layer: HMAC request signing, JWT sessions with IDOR-safe logout and real-time revocation, method-level RBAC, and analytics dashboards. Resolved live incidents including HikariCP pool exhaustion.",
    tags: ["Java", "Spring Boot", "Spring Security", "JWT", "HMAC-SHA256"],
  },
  {
    title: "GCB Digital Transformation Request Portal",
    description:
      "Enterprise workflow platform for GCB Bank's Agile Portfolio Office: request submission, line-manager approval via secure single-use email links, APO intake, BA assignment, and staged delivery tracking with phase-locked checklists — all backed by a full audit trail. Owned the entire backend, security layer, and production reliability work.",
    tags: ["Java 17", "Spring Boot 3", "PostgreSQL", "Spring Security", "JWT"],
  },
  {
    title: "Media Monitoring & Sentiment Platform",
    description:
      "A media-monitoring backend for a bank's corporate comms team, replacing manual article review with AI analysis. Coverage is scored by Claude against a weighted 4-dimension model with analyst overrides and audit trails. Built an async job-queue so LLM analysis never blocks the API, plus trends/reporting endpoints by publication, campaign, and channel.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Hibernate/JPA", "Claude API"],
  },
  {
    title: "DBeX: Remote DB Manager",
    description:
      "A secure database management app built with Python and FastAPI. Features SQLAlchemy for high-performance querying and MySQL integration.",
    tags: ["Python", "FastAPI", "MySQL", "SQLAlchemy"],
  },
  {
    title: "Digital Thermometer System",
    description:
      "Precision temperature sensing using C/C++ firmware and PCB design. Focused on real-time data processing and hardware-software integration.",
    tags: ["C/C++", "Embedded", "Arduino", "PCB Design"],
  },
];

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <motion.div
          className="center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          <p className="eyebrow">// Selected work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Production backends serving millions and live full-stack products I've designed,
            built, and shipped.
          </p>
        </motion.div>

        <div className="grid grid-2">
          {projects.map((project, index) => {
            const Wrapper = project.link ? 'a' : 'div';
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                viewport={{ once: true }}
              >
                <Wrapper
                  className="card"
                  {...(project.link
                    ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  <div className="proj-head">
                    <div className="proj-title-row">
                      <h3 className="proj-title">{project.title}</h3>
                      {project.link && <span className="badge-live">Live</span>}
                    </div>
                    <ExternalLink size={18} className="icon-muted" />
                  </div>

                  <p className="proj-desc">{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  {project.link && (
                    <span className="proj-link">
                      View project <ArrowUpRight size={14} />
                    </span>
                  )}
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
