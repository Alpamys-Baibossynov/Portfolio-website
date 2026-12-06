import { LanguageProvider } from '@/useLanguage';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About, Education } from '@/components/Education';
import { Achievements, Hobbies, Subjects } from '@/components/StudentLife';
import { Plans, Projects } from '@/components/ProjectsPlans';
import { Contact, Footer } from '@/components/ContactFooter';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Education />
          <Subjects />
          <Hobbies />
          <Achievements />
          <Projects />
          <Plans />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
