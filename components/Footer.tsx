import React from 'react';

const Footer = () => {
   return (
      <footer className="py-8 bg-slate-950 border-t border-slate-900">
         <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
            <p suppressHydrationWarning>
               © {new Date().getFullYear()} Full Stack Developer. Built with
               Next.js & Tailwind CSS.
            </p>
         </div>
      </footer>
   );
};

export default Footer;
