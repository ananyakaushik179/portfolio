import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#e8e4dc]"
    >
      {/* Aesthetic Animated Background (Fog/Auroras) */}
      <div className="absolute inset-0 z-0 bg-grain">
        {/* Blob 1 */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-purple-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"
        />
        {/* Blob 2 */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] bg-rose-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"
        />
        {/* Blob 3 */}
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-indigo-100 rounded-full mix-blend-multiply filter blur-[120px] opacity-60"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div style={{ y: y1, opacity }}>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-9xl font-serif text-stone-800 italic tracking-tight leading-none mix-blend-overlay"
          >
            little thoughts
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.5 }}
            className="mt-8 flex flex-col items-center gap-4"
          >
            <p className="text-stone-600 text-sm md:text-base font-sans font-light tracking-[0.2em] uppercase">
              est. 2024
            </p>
            <div className="w-[1px] h-12 bg-stone-400/50"></div>
            <p className="text-stone-600 text-lg md:text-xl font-serif italic">
              where peace meets perception
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-12 left-0 w-full flex justify-center"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-stone-500">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-stone-400"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
