import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  color: string;
  link?: string;
};

const projects: Project[] = [
  {
    title: "Divine Favor Hospital System",
    description:
      "A full-stack hospital management platform built to modernize and streamline hospital operations end-to-end — patient records, staff workflows, and administrative processes reimagined into a cohesive digital architecture. Designed and built both the frontend and backend independently, from data modeling to deployment.",
    tags: ["Full Stack", "React", "Spring Boot", "Healthcare Systems"],
    color: "from-rose-500/20 to-pink-600/20",
    link: "https://divine-favor-hospital-frontend-pk7h.vercel.app/",
  },
  {
    title: "Church Member Management System",
    description:
      "A full-stack platform giving church administrators a clean, centralized dashboard to monitor and manage member data — replacing scattered records with a single reliable source of truth. Designed the database and built both the frontend and backend on Java Spring Boot.",
    tags: ["Full Stack", "Java", "Spring Boot", "PostgreSQL", "React"],
    color: "from-violet-500/20 to-indigo-600/20",
    link: "https://church-project-phi.vercel.app/dashboard",
  },
  {
    title: "GCB Name Query Service",
    description:
      "A production banking API serving 3M+ customers, resolving names and accounts across multiple payment rails (GCB core banking, MTN Mobile Money, G-Money, virtual accounts) via live integration with Ghana's Digital OS / GHIPSS interbank router. Designed a per-institution strategy pattern to isolate divergent integrations behind one gateway, built dual-layer HMAC/API-key auth with zero-downtime credential rotation, fixed a live concurrency bug, and built a reconciliation scheduler with full audit trails.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "AWS", "HMAC-SHA256"],
    color: "from-amber-500/20 to-yellow-600/20",
  },
  {
    title: "GCB QR Closed-Loop Payment Service",
    description:
      "A production banking backend powering GCB Bank's QR-based closed-loop payments across mobile, USSD, and web channels. Owned the security, integration, and reporting layer: channel-based HMAC request signing, JWT sessions with IDOR-safe logout and real-time revocation, method-level RBAC, and analytics dashboards. Resolved production incidents including HikariCP connection-pool exhaustion and third-party latency bottlenecks.",
    tags: ["Java", "Spring Boot", "Spring Security", "JWT", "HMAC-SHA256"],
    color: "from-sky-500/20 to-blue-600/20",
  },
  {
    title: "GCB Digital Transformation Request Portal",
    description:
      "Enterprise workflow platform for GCB Bank's Agile Portfolio Office, managing digital transformation requests end-to-end: submission, line-manager approval via secure single-use email links, APO intake, BA assignment, and staged delivery tracking with phase-locked checklists — all backed by a full audit trail. Owned the entire backend, JWT/HMAC security layer, and production reliability work (N+1 fixes, connection-leak resolution, Postgres enum-binding fixes).",
    tags: ["Java 17", "Spring Boot 3", "PostgreSQL", "Spring Security", "JWT"],
    color: "from-emerald-500/20 to-teal-600/20",
  },
  {
    title: "Media Monitoring & Sentiment Platform",
    description:
      "A media-monitoring backend for a bank's corporate communications team, replacing manual article review with AI analysis. Journalists' coverage (text, URL, or file) is scored by Claude against a weighted 4-dimension model — message delivery, visibility, content effectiveness, and audience engagement — with analyst overrides and audit trails. Built an async job-queue so LLM analysis never blocks the API, plus trends/reporting endpoints aggregating coverage by publication, campaign, and channel.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Hibernate/JPA", "Claude API"],
    color: "from-fuchsia-500/20 to-purple-600/20",
  },
  {
    title: "DBeX: Remote DB Manager",
    description:
      "A secure database management app built with Python and FastAPI. Features SQLAlchemy for high-performance querying and MySQL integration.",
    tags: ["Python", "FastAPI", "MySQL", "SQLAlchemy"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Digital Thermometer System",
    description:
      "Precision temperature sensing using C/C++ firmware and PCB design. Focused on real-time data processing and hardware-software integration.",
    tags: ["C/C++", "Embedded Systems", "Arduino", "PCB Design"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    title: "Financial Accounting Bridge",
    description:
      "Combining accounting principles with advanced Excel to create data-driven financial models and automated reporting.",
    tags: ["Financial Accounting", "MS Excel", "Data Modeling"],
    color: "from-lime-500/20 to-green-600/20",
  },
  {
    title: "Mining Resource Tracker",
    description:
      "A specialized dashboard concept for tracking daily ore extraction volumes and equipment maintenance schedules.",
    tags: ["Data Analysis", "Python", "Industrial UX"],
    color: "from-yellow-600/20 to-orange-600/20",
  },
];

export function Projects() {
  return (
    <section className="min-h-screen px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-white text-3xl md:text-4xl mb-3 text-center"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-12"
        >
          Full-stack and backend systems I've designed and shipped — from
          production banking APIs serving millions to live full-stack products.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const CardWrapper = project.link ? 'a' : 'div';
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <CardWrapper
                  {...(project.link
                    ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className={`flex flex-col bg-gradient-to-br ${project.color} backdrop-blur-sm p-8 rounded-xl border border-white/10 h-full transition-all duration-300 hover:border-white/30 ${
                    project.link ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-white text-xl">{project.title}</h3>
                      {project.link && (
                        <span className="shrink-0 px-2 py-0.5 text-[11px] uppercase tracking-wide rounded-full bg-white/15 text-white/80 border border-white/10">
                          Live
                        </span>
                      )}
                    </div>
                    <ExternalLink
                      className={`w-5 h-5 shrink-0 transition-colors ${
                        project.link ? 'text-white/60 group-hover:text-white' : 'text-white/25'
                      }`}
                    />
                  </div>

                  <p className="text-white/70 mb-6">{project.description}</p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-white/10 text-white/80 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <span className="mt-5 inline-flex items-center gap-1 text-sm text-white/60 group-hover:text-white transition-colors">
                      View project
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  )}
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
