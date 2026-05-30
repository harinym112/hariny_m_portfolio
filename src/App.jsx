import Cursor from './components/Cursor.jsx';
import Noise from './components/Noise.jsx';
import ScrollIndicator from './components/ScrollIndicator.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Research from './components/Research.jsx';
import Certifications from './components/Certifications.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <>
      <Cursor />
      <Noise />
      <ScrollIndicator />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Research />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <footer style={{
        padding:'26px 10vw',
        borderTop:'1px solid var(--cream-07)',
        display:'flex',justifyContent:'space-between',alignItems:'center',
        fontSize:'0.58rem',color:'var(--cream-15)',
        letterSpacing:'0.12em',position:'relative',zIndex:2,
        background:'var(--bg)',
      }}>
        <span>© 2026 Hariny M — Madurai, Tamil Nadu</span>
        <span>Designed & built with <span style={{color:'var(--gold)'}}>intention</span></span>
      </footer>
    </>
  );
}
