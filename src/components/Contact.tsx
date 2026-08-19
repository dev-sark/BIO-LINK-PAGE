import imgWhatsapp1 from "figma:asset/a8f1ffe5b36a9a8e825f1844c5bd3931b2de961e.png";
import imgX1 from "figma:asset/8f2e14f9a21d836cf7a38164c7ffec3ce62f2f2f.png";
import imgLink1 from "figma:asset/427cb9be08387386337f69ca9b36512de5163353.png";
import { motion } from 'motion/react';
import { Mail } from 'lucide-react';

const socialLinks = [
  {
    name: "LinkedIn",
    icon: imgLink1,
    url: "https://linkedin.com/in/emmanuel-sarkodie-baa01925a",
  },
  {
    name: "X (Twitter)",
    icon: imgX1,
    url: "https://x.com/Kwabena_35",
  },
  {
    name: "WhatsApp",
    icon: imgWhatsapp1,
    url: "https://wa.me/233556167936",
  },
  {
    name: "GitHub",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.335-5.466-5.93 0-1.31.47-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.403c1.02.005 2.045.137 3.003.403 2.291-1.552 3.297-1.23 3.297-1.23.656 1.653.244 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.804 5.625-5.475 5.921.43.37.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
      </svg>
    ),
    url: "https://github.com/dev-sark",
  },
];

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap-narrow">
        <motion.div
          className="center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '2.5rem' }}
        >
          <p className="eyebrow">// Contact</p>
          <h2 className="section-title">Let's build something</h2>
          <p className="section-sub">
            Have a backend to architect or a product to ship? I'm open to new work — reach out
            and let's talk.
          </p>
        </motion.div>

        <motion.div
          className="panel contact-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{ marginBottom: '2rem' }}
        >
          <div className="skill-icon" style={{ margin: '0 auto 1rem' }}>
            <Mail size={22} />
          </div>
          <h3 className="skill-title" style={{ marginBottom: '0.5rem' }}>Email me</h3>
          <a href="mailto:sarkcess2004vs@gmail.com" className="contact-mail">
            sarkcess2004vs@gmail.com
          </a>

          <div className="socials">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="social"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {typeof social.icon === 'string' ? (
                  <img src={social.icon} alt={social.name} />
                ) : (
                  social.icon
                )}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.p
          className="footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          © 2025 Darko Sarkodie Emmanuel. Built with React.
        </motion.p>
      </div>
    </section>
  );
}
