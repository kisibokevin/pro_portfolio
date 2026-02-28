'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

// Animation variants
const fadeInUp = {
   initial: { opacity: 0, y: 60 },
   animate: { opacity: 1, y: 0 },
   transition: { duration: 0.6, ease: 'easeOut' },
};

const staggerContainer = {
   animate: {
      transition: {
         staggerChildren: 0.1,
      },
   },
};
const Hero = () => {
   const { scrollY } = useScroll();
   const y1 = useTransform(scrollY, [0, 500], [0, 200]);
   const y2 = useTransform(scrollY, [0, 500], [0, -150]);

   return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
         {/* Animated Background */}
         <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,1),rgba(2,6,23,1))]" />
            <motion.div
               style={{ y: y1 }}
               className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px]"
            />
            <motion.div
               style={{ y: y2 }}
               className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"
            />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
         </div>

         <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
            <motion.div
               variants={staggerContainer}
               initial="initial"
               animate="animate"
               className="space-y-8"
            >
               <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-sm"
               >
                  <span className="relative flex h-2 w-2">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  Available for freelance work
               </motion.div>

               <motion.h1
                  variants={fadeInUp}
                  className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
               >
                  Building digital
                  <br />
                  <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                     experiences
                  </span>
                  <br />
                  that matter.
               </motion.h1>

               <motion.p
                  variants={fadeInUp}
                  className="text-xl text-slate-400 max-w-2xl mx-auto"
               >
                  Full Stack Developer specializing in building exceptional
                  digital experiences. Focused on scalable architecture, clean
                  code, and pixel-perfect design.
               </motion.p>

               <motion.div
                  variants={fadeInUp}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
               >
                  <motion.button
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     className="px-8 py-4 bg-linear-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold flex items-center gap-2 shadow-lg shadow-cyan-500/25"
                  >
                     View Projects <ChevronDown className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-full text-white font-semibold hover:bg-slate-800 transition-colors"
                  >
                     Contact Me
                  </motion.button>
               </motion.div>

               <motion.div
                  variants={fadeInUp}
                  className="pt-12 flex justify-center gap-6"
               >
                  {[Github, Linkedin, Mail].map((Icon, idx) => (
                     <motion.a
                        key={idx}
                        href="#"
                        whileHover={{ y: -5, scale: 1.1 }}
                        className="p-3 rounded-full bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
                     >
                        <Icon className="w-5 h-5" />
                     </motion.a>
                  ))}
               </motion.div>
            </motion.div>
         </div>

         {/* Scroll Indicator */}
         <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500"
         >
            <ChevronDown className="w-6 h-6" />
         </motion.div>
      </section>
   );
};

export default Hero;
