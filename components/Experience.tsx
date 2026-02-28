'use client';
import { motion } from 'framer-motion';
const Experience = () => {

   const experiences = [
      {
         role: 'Senior Full Stack Engineer',
         company: 'TechCorp',
         period: '2022 - Present',
         description:
            'Leading development of core platform serving 2M+ users. Architected microservices infrastructure reducing latency by 40%.',
      },
      {
         role: 'Full Stack Developer',
         company: 'StartupXYZ',
         period: '2020 - 2022',
         description:
            'Built MVP to acquisition. Implemented CI/CD pipelines and established engineering best practices for team of 8.',
      },
      {
         role: 'Software Engineer',
         company: 'Digital Agency',
         period: '2018 - 2020',
         description:
            'Delivered 20+ client projects across fine tech, healthcare, and e-commerce sectors.',
      },
   ];

   return (
      <section id="experience" className="py-32 bg-slate-900 relative">
         <div className="max-w-4xl mx-auto px-6">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Experience
               </h2>
               <p className="text-slate-400">
                  A journey through professional growth
               </p>
            </motion.div>

            <div className="relative">
               <div className="absolute left-8 top-0 bottom-0 w-px bg-linear-to-b from-cyan-500 to-blue-600 md:left-1/2 md:-translate-x-1/2" />

               {experiences.map((exp, idx) => (
                  <motion.div
                     key={idx}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.2 }}
                     className={`relative flex items-start gap-8 mb-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                     <div className="hidden md:block md:w-1/2" />

                     <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900 z-10 mt-1.5" />

                     <div className="ml-16 md:ml-0 md:w-1/2 bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/30 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                           <h3 className="text-xl font-bold text-white">
                              {exp.role}
                           </h3>
                           <span className="text-sm text-cyan-400 font-medium">
                              {exp.period}
                           </span>
                        </div>
                        <div className="text-slate-400 font-medium mb-3">
                           {exp.company}
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                           {exp.description}
                        </p>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Experience;