import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const links = [
  { label:'About',    href:'#about' },
  { label:'Projects', href:'#projects' },
  { label:'Research', href:'#research' },
  { label:'Certs',    href:'#certifications' },
  { label:'Contact',  href:'#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.nav
      initial={{ y:-28, opacity:0 }}
      animate={{ y:0, opacity:1 }}
      transition={{ duration:0.9, delay:0.3, ease:[0.16,1,0.3,1] }}
      style={{
        position:'fixed',top:0,left:0,right:0,zIndex:100,
        padding:'20px 10vw',
        display:'flex',justifyContent:'space-between',alignItems:'center',
        background: scrolled ? 'rgba(7,6,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--cream-07)' : 'none',
        transition:'all 0.5s ease',
      }}
    >
      <a href="#hero" style={{ textDecoration:'none', cursor:'none', display:'flex', alignItems:'center', gap:'10px' }}>
        <img src="/logo.png" alt="HM" style={{ height:'38px',filter:'drop-shadow(0 0 12px rgba(201,151,74,0.35))' }}/>
      </a>

      <ul style={{ display:'flex',gap:'44px',listStyle:'none' }}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} data-hover="true"
              onMouseEnter={()=>setActive(l.href)}
              onMouseLeave={()=>setActive('')}
              style={{
                color: active===l.href ? 'var(--cream)' : 'var(--cream-30)',
                fontSize:'0.6rem',letterSpacing:'0.26em',
                textTransform:'uppercase',textDecoration:'none',
                cursor:'none',transition:'color 0.3s',position:'relative',
              }}
            >
              {l.label}
              <motion.span
                animate={{ scaleX: active===l.href ? 1 : 0, opacity: active===l.href ? 1 : 0 }}
                transition={{ duration:0.22 }}
                style={{
                  position:'absolute',bottom:'-5px',left:0,right:0,
                  height:'1px',background:'var(--gold)',
                  transformOrigin:'left',display:'block',
                }}
              />
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
