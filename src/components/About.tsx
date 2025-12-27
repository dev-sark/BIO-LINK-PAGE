import { motion } from 'motion/react';

export function About() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl"
      >
        <div className="bg-[#071e0c]/60 backdrop-blur-sm p-8 md:p-12 rounded-lg border border-white/10 shadow-2xl">
          <h2 className="text-white text-3xl md:text-4xl mb-6">About Me</h2>
          <div className="space-y-4 text-white/80 text-lg">
            <p>
              Hello! I'm Darko Sarkodie Emmanuel, a passionate UI/UX designer and developer 
              dedicated to creating intuitive and visually stunning digital experiences.
            </p>
            <p>
              With a keen eye for design and a solid foundation in development, I bridge 
              the gap between aesthetics and functionality, ensuring every project I work 
              on is both beautiful and user-friendly.
            </p>
            <p>
              I specialize in modern web technologies, design systems, and creating 
              seamless user experiences that make a lasting impact.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
