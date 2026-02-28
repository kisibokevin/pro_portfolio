'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projects = [
   {
      title: 'E-Commerce Platform',
      description:
         'Full-stack scalable e-commerce solution with real-time inventory, payment processing, and AI-powered recommendations.',
      tech: ['Next.js', 'PostgreSQL', 'Redis', 'Stripe', 'OpenAI'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      github: '#',
      live: '#',
      featured: true,
   },
   {
      title: 'SaaS Analytics Dashboard',
      description:
         'Real-time data visualization platform processing millions of events with sub-second latency.',
      tech: ['React', 'Node.js', 'ClickHouse', 'WebSocket', 'D3.js'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      github: '#',
      live: '#',
      featured: true,
   },
   {
      title: 'AI Content Generator',
      description:
         'LLM-powered application for automated content creation with fine-tuned models and custom pipelines.',
      tech: ['Python', 'FastAPI', 'LangChain', 'Vector DB', 'React'],
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      github: '#',
      live: '#',
      featured: false,
   },
   {
      title: 'Microservices Architecture',
      description:
         'Distributed system handling 10k+ TPS with event-driven architecture and service mesh.',
      tech: ['Go', 'gRPC', 'Kafka', 'Kubernetes', 'Prometheus'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      github: '#',
      live: '#',
      featured: false,
   },
];

const Projects = () => {
   const [filter, setFilter] = useState('all');

   const filteredProjects =
      filter === 'all' ? projects : projects.filter((p) => p.featured);

   return (
      <section id="projects" className="py-32 bg-slate-950 relative">
         <div className="max-w-7xl mx-auto px-6">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
            >
               <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                     Featured Work
                  </h2>
                  <p className="text-slate-400 max-w-xl">
                     A selection of projects that demonstrate technical
                     complexity and business impact.
                  </p>
               </div>

               <div className="flex gap-2">
                  {['all', 'featured'].map((f) => (
                     <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                           filter === f
                              ? 'bg-cyan-500 text-white'
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                     >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                     </button>
                  ))}
               </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
               <AnimatePresence mode="wait">
                  {filteredProjects.map((project, idx) => (
                     <motion.div
                        key={project.title}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all duration-500"
                     >
                        <div className="aspect-video overflow-hidden">
                           <Image
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              width={800}
                              height={450}
                           />
                           <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60" />
                        </div>

                        <div className="p-6 relative">
                           {project.featured && (
                              <span className="absolute -top-3 right-6 px-3 py-1 bg-cyan-500 text-white text-xs font-bold rounded-full">
                                 FEATURED
                              </span>
                           )}

                           <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                              {project.title}
                           </h3>
                           <p className="text-slate-400 mb-4 line-clamp-2">
                              {project.description}
                           </p>

                           <div className="flex flex-wrap gap-2 mb-6">
                              {project.tech.map((tech) => (
                                 <span
                                    key={tech}
                                    className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700"
                                 >
                                    {tech}
                                 </span>
                              ))}
                           </div>

                           <div className="flex gap-4">
                              <a
                                 href={project.github}
                                 className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                              >
                                 <Github className="w-4 h-4" /> Code
                              </a>
                              <a
                                 href={project.live}
                                 className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                              >
                                 <ExternalLink className="w-4 h-4" /> Live Demo
                              </a>
                           </div>
                        </div>
                     </motion.div>
                  ))}
               </AnimatePresence>
            </div>
         </div>
      </section>
   );
};

export default Projects;