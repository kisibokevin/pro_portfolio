'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 50);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   const navLinks = [
      { name: 'About', href: '#about' },
      { name: 'Skills', href: '#skills' },
      { name: 'Projects', href: '#projects' },
      { name: 'Experience', href: '#experience' },
      { name: 'Contact', href: '#contact' },
   ];

   return (
      <nav
         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/80 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'}`}
      >
         <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
               <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
               >
                  &lt;Dev /&gt;
               </motion.div>

               {/* Desktop Nav */}
               <div className="hidden md:flex items-center gap-8">
                  {navLinks.map((link, idx) => (
                     <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium"
                     >
                        {link.name}
                     </motion.a>
                  ))}
                  <motion.button
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     whileHover={{ scale: 1.05 }}
                     whileTap={{ scale: 0.95 }}
                     className="px-5 py-2 bg-linear-to-r from-cyan-500 to-blue-600 rounded-full text-white font-medium text-sm"
                  >
                     Hire Me
                  </motion.button>
               </div>

               {/* Mobile Menu Button */}
               <button
                  className="md:hidden text-slate-300"
                  onClick={() => setIsOpen(!isOpen)}
               >
                  {isOpen ? <X /> : <Menu />}
               </button>
            </div>
         </div>

         {/* Mobile Nav */}
         <AnimatePresence>
            {isOpen && (
               <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden bg-slate-900 border-b border-slate-800"
               >
                  <div className="px-6 py-4 space-y-4">
                     {navLinks.map((link) => (
                        <a
                           key={link.name}
                           href={link.href}
                           onClick={() => setIsOpen(false)}
                           className="block text-slate-300 hover:text-cyan-400 transition-colors"
                        >
                           {link.name}
                        </a>
                     ))}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </nav>
   );
};

export default Navigation;