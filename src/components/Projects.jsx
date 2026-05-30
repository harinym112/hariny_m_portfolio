import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../data/portfolio.js';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:36 },
  visible:{ opacity:1, y:0, transition:{ duration:0.9, delay, ease:[0.16,1,0.3,1] } },
});

function ProjectCard({ p, delay, featured }) {
  const [pos, setPos] = useState({ x:'50%', y:'50%' });
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-60px' });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x:((e.clientX-r.left)/r.width*100).toFixed(1)+'%',
      y:((e.clientY-r.top)/r.height*100).toFixed(1)+'%',
    });
  };

  return (
    <motion.div ref={ref} variants={fadeUp(delay)} initial="hidden" animate={inView?'visible':'hidden'}
      onMouseMove={handleMove} data-hover="true"
      style={{
        gridColumn: featured ? 'span 2' : 'span 1',
        background: featured
          ? 'linear-gradient(135deg,rgba(201,151,74,0.06) 0%,rgba(237,229,216,0.02) 60%)'
          : 'var(--cream-04)',
        border:`1px solid ${featured ? 'rgba(201,151,74,0.2)' : 'var(--cream-07)'}`,
        padding: featured ? '56px 52px' : '42px 38px',
        position:'relative',overflow:'hidden',cursor:'none',
        transition:'border-color 0.4s,transform 0.4s',
      }}
      onMouseEnter={e=>{
        e.currentTarget.style.borderColor='rgba(201,151,74,0.35)';
        e.currentTarget.style.transform = featured ? '' : 'translateY(-4px)';
      }}
      onMouseLeave={e=>{
        e.currentTarget.style.borderColor = featured ? 'rgba(201,151,74,0.2)' : 'var(--cream-07)';
        e.currentTarget.style.transform='';
      }}
    >
      {/* Mouse glow */}
      <div style={{
        position:'absolute',inset:0,
        background:`radial-gradient(circle at ${pos.x} ${pos.y}, rgba(201,151,74,0.07) 0%, transparent 55%)`,
        pointerEvents:'none',
      }}/>

      {/* Featured top bar */}
      {featured && (
        <div style={{
          position:'absolute',top:0,left:0,right:0,height:'2px',
          background:'linear-gradient(90deg,transparent 0%,var(--gold) 30%,rgba(201,151,74,0.3) 70%,transparent 100%)',
        }}/>
      )}

      {/* Accent number */}
      {p.accent && (
        <div style={{
          position:'absolute',
          top: featured?'36px':'26px',
          right: featured?'44px':'30px',
          fontFamily:'var(--display)',
          fontSize: featured?'2.8rem':'2rem',
          color:'rgba(201,151,74,0.22)',fontWeight:300,
          letterSpacing:'-0.03em',
        }}>{p.accent}</div>
      )}

      {/* Tag */}
      <div style={{
        fontSize:'0.56rem',letterSpacing:'0.26em',textTransform:'uppercase',
        color:'var(--gold)',marginBottom:'18px',
        display:'flex',alignItems:'center',gap:'9px',
      }}>
        <span style={{
          width:'5px',height:'5px',background:'var(--gold)',borderRadius:'50%',
          display:'inline-block',animation:'pulse 2.2s ease-in-out infinite',
        }}/>
        {p.tag}
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily:'var(--display)',
        fontSize: featured?'2.6rem':'1.9rem',
        fontWeight:400,lineHeight:1.15,color:'var(--cream)',
        marginBottom:'16px',
        letterSpacing: featured ? '-0.02em' : '0',
      }}>{p.title}</h3>

      <p style={{
        fontSize:'0.77rem',lineHeight:2.0,
        color:'var(--cream-50)',maxWidth:'600px',
      }}>{p.desc}</p>

      <div style={{ marginTop:'20px',display:'flex',flexDirection:'column',gap:'8px' }}>
        {p.highlights.map((h,i) => (
          <div key={i} style={{
            fontSize:'0.7rem',color:'var(--cream-50)',
            display:'flex',alignItems:'flex-start',gap:'11px',lineHeight:1.7,
          }}>
            <span style={{color:'var(--gold)',flexShrink:0,marginTop:'2px',opacity:0.8}}>→</span>
            {h}
          </div>
        ))}
      </div>

      <div style={{ marginTop:'24px',display:'flex',flexWrap:'wrap',gap:'6px' }}>
        {p.tech.map(t => (
          <span key={t} style={{
            fontSize:'0.57rem',padding:'4px 11px',
            border:'1px solid var(--cream-07)',
            color:'var(--cream-30)',letterSpacing:'0.08em',
          }}>{t}</span>
        ))}
      </div>

      <div style={{
        position:'absolute',bottom:'22px',right:'26px',
        fontSize:'0.54rem',letterSpacing:'0.14em',
        color:'var(--cream-15)',
      }}>{p.period}</div>

      <style>{`@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.65)}}`}</style>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="projects" ref={ref} style={{
      padding:'140px 10vw',
      background:`
        radial-gradient(ellipse 50% 40% at 0% 50%, rgba(120,80,200,0.04) 0%, transparent 60%),
        var(--bg)
      `,
      position:'relative',zIndex:2,
    }}>
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'64px' }}>
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}>
          <div className="section-label">
            <span className="num">02</span> Projects
          </div>
          <h2 style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(2.6rem,4.8vw,4.2rem)',
            fontWeight:300,lineHeight:1.08,color:'var(--cream)',
          }}>
            Built &<br /><em style={{color:'var(--gold)',fontStyle:'italic'}}>Open-sourced</em>
          </h2>
        </motion.div>
        <motion.p variants={fadeUp(0.1)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            fontSize:'0.66rem',color:'var(--cream-30)',
            letterSpacing:'0.08em',maxWidth:'210px',lineHeight:1.9,textAlign:'right',
          }}>
          7 end-to-end systems — all available on GitHub
        </motion.p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px' }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} delay={i*0.07} featured={p.featured} />
        ))}
      </div>
    </section>
  );
}
