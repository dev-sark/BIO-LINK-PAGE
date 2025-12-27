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
    description: "Connect professionally"
  },
  {
    name: "X (Twitter)",
    icon: imgX1,
    url: "https://x.com/Kwabena_35",
    description: "Follow for updates"
  },
  {
    name: "WhatsApp",
    icon: imgWhatsapp1,
    url: "https://wa.me/233556167936",
    description: "Direct message"
  }
  ,
  {
    name: "GitHub",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.335-5.466-5.93 0-1.31.47-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.403c1.02.005 2.045.137 3.003.403 2.291-1.552 3.297-1.23 3.297-1.23.656 1.653.244 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.804 5.625-5.475 5.921.43.37.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
      </svg>
    ),
    url: "https://github.com/dev-sark",
    description: "View projects"
  }
];

export function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full relative z-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-white text-3xl md:text-4xl mb-4">Let's Connect</h2>
          <p className="text-white/70 text-lg">
            Have a project in mind? Let's work together to create something amazing.
          </p>
        </motion.div>

        {/* Email Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-[#071e0c]/60 backdrop-blur-sm p-8 rounded-lg border border-white/10 mb-8 text-center"
        >
          <Mail className="w-12 h-12 text-white mx-auto mb-4" />
          <h3 className="text-white text-xl mb-2">Email Me</h3>
          <a href="mailto:sarkcess2004vs@gmail.com" className="text-green-400 hover:text-green-300 transition-colors">
            sarkcess2004vs@gmail.com
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white text-xl text-center mb-6">Connect on Social Media</h3>
          <div className="flex justify-center items-center gap-8">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group relative cursor-pointer"
                aria-label={social.name}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center text-white">
                  {typeof social.icon === 'string' ? (
                    <img 
                      src={social.icon} 
                      alt={social.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      {social.icon}
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <span className="text-white/70 text-sm">{social.name}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center text-white/50 text-sm"
        >
          <p>© 2025 Darko Sarkodie Emmanuel. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  );
}
