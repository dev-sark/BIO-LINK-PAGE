import imgEllipse1 from "figma:asset/918d3fcc78b7514dbdf3e803e9545ba8b41b4df0.png";
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 relative inline-block"
        >
          <div className="w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] rounded-full overflow-hidden border-4 border-white/30 shadow-2xl ring-4 ring-white/10">
            <img 
              src={imgEllipse1} 
              alt="Darko Sarkodie Emmanuel" 
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#d9d9d9] to-[#f0f0f0] px-8 py-4 shadow-2xl backdrop-blur-sm border-2 border-white/20"
          >
            <h1 className="text-black text-base md:text-lg lg:text-xl tracking-[0.2em] whitespace-nowrap">
              DARKO SARKODIE EMMANUEL
            </h1>
          </motion.div>
        </motion.div>

        {/* Title & Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 space-y-4"
        >
          <h2 className="text-white text-3xl md:text-5xl lg:text-6xl">
            Full-Stack Developer | JavaScript & Node.js Specialist
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto">
            Building scalable web applications with JavaScript, Node.js, and modern frontend frameworks. Focused on clean code and efficient problem-solving.
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}