'use client';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Layers, Layout, Server } from 'lucide-react';


const Skills = () => {
   const skills = [
      {
         name: 'React / Next.js',
         icon: <Layout className="w-6 h-6" />,
         level: 95,
         color: 'from-blue-500 to-cyan-400',
      },
      {
         name: 'TypeScript',
         icon: <Code2 className="w-6 h-6" />,
         level: 90,
         color: 'from-blue-600 to-blue-400',
      },
      {
         name: 'Node.js',
         icon: <Server className="w-6 h-6" />,
         level: 88,
         color: 'from-green-500 to-emerald-400',
      },
      {
         name: 'PostgreSQL / MongoDB',
         icon: <Database className="w-6 h-6" />,
         level: 85,
         color: 'from-indigo-500 to-purple-400',
      },
      {
         name: 'Docker / Kubernetes',
         icon: <Layers className="w-6 h-6" />,
         level: 80,
         color: 'from-blue-500 to-indigo-400',
      },
      {
         name: 'AWS / Cloud',
         icon: <Globe className="w-6 h-6" />,
         level: 82,
         color: 'from-orange-500 to-yellow-400',
      },
   ];
   return (
      <section id="skills" className="py-32 bg-slate-900 relative">
         <div className="max-w-7xl mx-auto px-6">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-16"
            >
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Technical Arsenal
               </h2>
               <p className="text-slate-400 max-w-2xl mx-auto">
                  Constantly evolving skill set focused on modern, scalable
                  technologies
               </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {skills.map((skill, idx) => (
                  <motion.div
                     key={skill.name}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1 }}
                     whileHover={{ y: -5 }}
                     className="group relative bg-slate-800/50 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
                  >
                     <div
                        className={`absolute inset-0 bg-lnear-to-r ${skill.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                     />

                     <div className="relative flex items-start justify-between mb-4">
                        <div
                           className={`p-3 rounded-xl bg-linear-to-r ${skill.color} text-white`}
                        >
                           {skill.icon}
                        </div>
                        <span className="text-2xl font-bold text-white">
                           {skill.level}%
                        </span>
                     </div>

                     <h3 className="text-lg font-semibold text-white mb-2">
                        {skill.name}
                     </h3>

                     <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                           initial={{ width: 0 }}
                           whileInView={{ width: `${skill.level}%` }}
                           viewport={{ once: true }}
                           transition={{ duration: 1, delay: 0.5 }}
                           className={`h-full bg-linear-to-r ${skill.color}`}
                        />
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Skills;