import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { certs } from '../data/portfolio.js';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:28 },
  visible:{ opacity:1, y:0, transition:{ duration:0.85, delay, ease:[0.16,1,0.3,1] } },
});

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="certifications" ref={ref} style={{
      padding:'140px 10vw',
      background:`
        radial-gradient(ellipse 60% 50% at 0% 60%, rgba(201,151,74,0.04) 0%, transparent 65%),
        var(--bg)
      `,
      position:'relative',zIndex:2,
    }}>
      <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}
        className="section-label">
        <span className="num">04</span> Certifications
      </motion.div>

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'56px'}}>
        <motion.h2 variants={fadeUp(0.08)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(2.6rem,4.8vw,4.2rem)',
            fontWeight:300,lineHeight:1.08,color:'var(--cream)',
          }}>
          Verified<br /><em style={{color:'var(--gold)',fontStyle:'italic'}}>Credentials</em>
        </motion.h2>
        <motion.p variants={fadeUp(0.12)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            fontSize:'0.75rem',color:'var(--cream-30)',
            letterSpacing:'0.08em',maxWidth:'200px',lineHeight:1.9,textAlign:'right',
          }}>
          {certs.length} verified certifications across cloud, security, engineering & AI
        </motion.p>
      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fill, minmax(270px, 1fr))',
        gap:'2px',
      }}>
        {certs.map((c, i) => (
          <motion.div key={c.name}
            variants={fadeUp(0.06+i*0.05)} initial="hidden" animate={inView?'visible':'hidden'}
            data-hover="true"
            style={{
              background:'var(--cream-04)',
              border:'1px solid var(--cream-07)',
              padding:'26px 24px 24px',position:'relative',overflow:'hidden',
              cursor:'none',
              transition:'border-color 0.3s,transform 0.3s,background 0.3s',
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.borderColor='rgba(201,151,74,0.28)';
              e.currentTarget.style.transform='translateY(-5px)';
              e.currentTarget.style.background='rgba(201,151,74,0.04)';
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.borderColor='var(--cream-07)';
              e.currentTarget.style.transform='';
              e.currentTarget.style.background='var(--cream-04)';
            }}
          >
            {/* Bottom progress bar */}
            <div className="cert-bar" style={{
              position:'absolute',bottom:0,left:0,
              width:'0%',height:'2px',
              background:'linear-gradient(90deg,var(--gold),rgba(201,151,74,0.3))',
              transition:'width 0.4s ease',
            }}/>

            {/* Index */}
            <div style={{
              position:'absolute',top:'14px',right:'16px',
              fontFamily:'var(--display)',
              fontSize:'1.5rem',fontWeight:300,
              color:'rgba(201,151,74,0.1)',
              lineHeight:1,
            }}>{String(i+1).padStart(2,'0')}</div>

            {/* Category */}
            <div style={{
              fontSize:'0.66rem',letterSpacing:'0.22em',textTransform:'uppercase',
              color:'var(--gold)',marginBottom:'14px',
              display:'flex',alignItems:'center',gap:'8px',
            }}>
              <span style={{fontSize:'0.9rem'}}>{c.icon}</span>
              {c.cat}
            </div>

            {/* Name */}
            <div style={{
              fontFamily:'var(--display)',fontSize:'1.2rem',
              color:'var(--cream)',lineHeight:1.4,marginBottom:'12px',
              paddingRight:'26px',
            }}>{c.name}</div>

            {/* Org */}
            <div style={{
              fontSize:'0.69rem',color:'var(--cream-30)',
              letterSpacing:'0.04em',
              display:'flex',alignItems:'center',gap:'8px',
            }}>
              <span style={{
                width:'14px',height:'1px',
                background:'var(--gold-dim)',display:'inline-block',flexShrink:0,
              }}/>
              {c.org}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        [data-hover="true"]:hover .cert-bar { width: 100% !important; }
      `}</style>
    </section>
  );
}
