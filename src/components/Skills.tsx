import { motion } from 'motion/react';
import { Palette, Code, Figma, Smartphone, Cpu, Terminal } from 'lucide-react';

const skills = [
  {
    icon: Cpu, // Or 'Settings' if 'Cpu' isn't available
    title: "Engineering & Simulation",
    description: "Modeling and designing complex technical systems",
    items: ["MATLAB/Simulink", "Autodesk Eagle", "LT Spice", "PCB Design"]
  },
  {
    icon: Terminal, // Or 'Code' if 'Terminal' isn't available
    title: "Developer Tools & Cloud",
    description: "Modern environment for scalable development",
    items: ["VS Code", "Docker", "Google Cloud Platform (GCP)", "AWS"]
  },
  {
    icon: Code,
    title: "Frontend Development",
    description: "Building responsive, modern web apps",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js"]
  },
  {
    icon: Smartphone,
    title: "Mobile Design",
    description: "Crafting seamless mobile experiences",
    items: ["iOS Design", "Android Design", "Responsive Design", "Mobile-First"]
  }
];

export function Skills() {
  return (
    <section className="min-h-screen px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-white text-3xl md:text-4xl mb-12 text-center"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#071e0c]/40 backdrop-blur-sm p-6 rounded-lg border border-white/10 hover:border-white/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white text-lg mb-2">{skill.title}</h3>
                <p className="text-white/60 text-sm mb-4">{skill.description}</p>
                <ul className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-white/70 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2" />
                      {item}
                    </li>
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