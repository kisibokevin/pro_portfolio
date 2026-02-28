'use client';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Code2, Sparkles } from 'lucide-react';

const About = () => {
   return (
      <section
         id="about"
         className="py-32 bg-slate-950 relative overflow-hidden"
      >
         <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-800 to-transparent" />

         <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
               >
                  <div className="relative">
                     <div className="absolute -inset-4 bg-linear-to-r from-cyan-500 to-blue-600 rounded-2xl blur-2xl opacity-30" />
                     <div className="relative bg-slate-900 rounded-2xl p-8 border border-slate-800">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-4">
                              <div className="h-32 bg-slate-800 rounded-lg flex items-center justify-center">
                                 <Terminal className="w-12 h-12 text-cyan-400" />
                              </div>
                              <div className="h-24 bg-slate-800 rounded-lg flex items-center justify-center">
                                 <Cpu className="w-10 h-10 text-blue-400" />
                              </div>
                           </div>
                           <div className="space-y-4 pt-8">
                              <div className="h-24 bg-slate-800 rounded-lg flex items-center justify-center">
                                 <Code2 className="w-10 h-10 text-purple-400" />
                              </div>
                              <div className="h-32 bg-slate-800 rounded-lg flex items-center justify-center">
                                 <Sparkles className="w-12 h-12 text-emerald-400" />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </motion.div>

               <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-6"
               >
                  <h2 className="text-4xl md:text-5xl font-bold text-white">
                     Architecting the future of
                     <span className="text-cyan-400"> web</span>
                  </h2>
                  <p className="text-lg text-slate-400 leading-relaxed">
                     With over 6 years of experience in full-stack development,
                     I specialize in transforming complex problems into elegant,
                     efficient solutions. My approach combines technical
                     excellence with creative thinking.
                  </p>
                  <p className="text-lg text-slate-400 leading-relaxed">
                     I&apos;ve architected systems handling millions of requests, led
                     engineering teams, and shipped products from zero to one.
                     Currently focused on AI-integrated applications and
                     high-performance distributed systems.
                  </p>

                  <div className="grid grid-cols-3 gap-6 pt-6">
                     {[
                        { number: '6+', label: 'Years Experience' },
                        { number: '50+', label: 'Projects Shipped' },
                        { number: '2M+', label: 'Users Impacted' },
                     ].map((stat, idx) => (
                        <div key={idx} className="text-center">
                           <div className="text-3xl font-bold text-white mb-1">
                              {stat.number}
                           </div>
                           <div className="text-sm text-slate-500">
                              {stat.label}
                           </div>
                        </div>
                     ))}
                  </div>
               </motion.div>
            </div>
         </div>
      </section>
   );
};

export default About;