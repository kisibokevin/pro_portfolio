'use client';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
const Contact = () => {
   return (
      <section
         id="contact"
         className="py-32 bg-slate-950 relative overflow-hidden"
      >
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />

         <div className="max-w-4xl mx-auto px-6 relative z-10">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-center mb-12"
            >
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Let&apos;s Build Together
               </h2>
               <p className="text-slate-400 text-lg">
                  Have a project in mind? Let&apos;s discuss how we can work
                  together.
               </p>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-slate-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-800"
            >
               <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">
                           Name
                        </label>
                        <input
                           type="text"
                           className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                           placeholder="John Doe"
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">
                           Email
                        </label>
                        <input
                           type="email"
                           className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                           placeholder="john@example.com"
                        />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-sm font-medium text-slate-300">
                        Message
                     </label>
                     <textarea
                        rows={5}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                        placeholder="Tell me about your project..."
                     />
                  </div>

                  <motion.button
                     whileHover={{ scale: 1.02 }}
                     whileTap={{ scale: 0.98 }}
                     type="submit"
                     className="w-full py-4 bg-linear-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold text-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow"
                  >
                     Send Message
                  </motion.button>
               </form>
            </motion.div>

            <div className="mt-12 flex justify-center gap-8">
               {[
                  { icon: Github, href: '#', label: 'GitHub' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  {
                     icon: Mail,
                     href: 'mailto:hello@example.com',
                     label: 'Email',
                  },
               ].map((social) => (
                  <motion.a
                     key={social.label}
                     href={social.href}
                     whileHover={{ y: -3 }}
                     className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                     <social.icon className="w-5 h-5" />
                     <span className="text-sm font-medium">{social.label}</span>
                  </motion.a>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Contact;