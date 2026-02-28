import { About, Contact, Experience, Footer, Hero, Navigation, Projects, Skills } from '@/components';
export default function Home() {
   return (
      <div className="bg-slate-950 min-h-screen text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
         <Navigation />
         <Hero />
         <About />
         <Skills />
         <Projects />
         <Experience />
         <Contact />
         <Footer />
      </div>
   );
}
