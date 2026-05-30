import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:30 },
  visible:{ opacity:1, y:0, transition:{ duration:0.9, delay, ease:[0.16,1,0.3,1] } },
});

const metrics = [
  { val:'96%', label:'Classification Accuracy' },
  { val:'16+',  label:'Drone Types Classified' },
  { val:'4+', label:'Drone Controllers' }
];

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="research" ref={ref} style={{
      padding:'140px 10vw',
      background:`
        radial-gradient(ellipse 50% 50% at 50% 0%, rgba(201,151,74,0.04) 0%, transparent 70%),
        var(--bg-warm)
      `,
      position:'relative',zIndex:2,
    }}>
      <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}
        className="section-label">
        <span className="num">03</span> Research
      </motion.div>

      <motion.h2 variants={fadeUp(0.08)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          fontFamily:'var(--display)',
          fontSize:'clamp(2.6rem,4.8vw,4.2rem)',
          fontWeight:300,lineHeight:1.08,color:'var(--cream)',marginBottom:'52px',
        }}>
        Peer-Reviewed<br /><em style={{color:'var(--gold)',fontStyle:'italic'}}>Publication</em>
      </motion.h2>

      <motion.div variants={fadeUp(0.15)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          background:'linear-gradient(135deg,rgba(201,151,74,0.05) 0%,rgba(237,229,216,0.02) 60%)',
          border:'1px solid rgba(201,151,74,0.2)',
          padding:'56px 60px',position:'relative',overflow:'hidden',
          maxWidth:'940px',
        }}
      >
        {/* Top bar */}
        <div style={{
          position:'absolute',top:0,left:0,right:0,height:'2px',
          background:'linear-gradient(90deg,transparent,var(--gold) 30%,var(--gold-dim) 70%,transparent)',
        }}/>
        {/* Big quote mark */}
        <div style={{
          position:'absolute',top:'8px',right:'32px',
          fontFamily:'var(--display)',
          fontSize:'12rem',color:'rgba(201,151,74,0.04)',lineHeight:1,
          userSelect:'none',pointerEvents:'none',
        }}>"</div>

        {/* Status badge */}
        <div style={{
          display:'inline-flex',alignItems:'center',gap:'9px',
          fontSize:'0.57rem',letterSpacing:'0.22em',textTransform:'uppercase',
          color:'var(--gold)',border:'1px solid rgba(201,151,74,0.28)',
          padding:'7px 16px',marginBottom:'28px',
        }}>
          <span style={{
            width:'5px',height:'5px',background:'var(--gold)',borderRadius:'50%',
            animation:'rpulse 1.6s infinite',display:'inline-block',
          }}/>
          Under Review — Journal Publication
        </div>

        <h3 style={{
          fontFamily:'var(--display)',
          fontSize:'2.4rem',fontWeight:300,lineHeight:1.2,
          color:'var(--cream)',marginBottom:'24px',
          letterSpacing:'-0.015em',
        }}>
          RF-Based Drone Detection &<br />Localization via Deep Learning
        </h3>

        <p style={{
          fontSize:'0.79rem',lineHeight:2.05,
          color:'var(--cream-50)',maxWidth:'680px',
        }}>
          Engineered an RF-based drone detection and classification system using deep learning, achieving 94% classification accuracy across 5+ drone types on real-world RF signal data. Designed a dual-branch adaptive fusion architecture for simultaneous single/multi-drone identification and GPS localization. Presented and won 1st Prize at both TechClustres (Kongunadu College) and TechMeraki (PSNA College).
        </p>

        <div style={{
          display:'flex',gap:'52px',marginTop:'44px',
          paddingTop:'32px',borderTop:'1px solid var(--cream-07)',
          flexWrap:'wrap',
        }}>
          {metrics.map((m,i) => (
            <div key={i}>
              <div style={{
                fontFamily:'var(--display)',
                fontSize:'2.5rem',color:'var(--gold)',fontWeight:300,
                letterSpacing:'-0.02em',
              }}>{m.val}</div>
              <div style={{
                fontSize:'0.55rem',letterSpacing:'0.2em',
                textTransform:'uppercase',color:'var(--cream-30)',marginTop:'5px',
              }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div style={{display:'flex',flexWrap:'wrap',gap:'6px',marginTop:'28px'}}>
          {['Python','PyTorch','Streamlit','Deep Learning','RF Signal Processing','Dual-Branch Architecture'].map(t=>(
            <span key={t} style={{
              fontSize:'0.56rem',padding:'4px 11px',
              border:'1px solid var(--cream-07)',
              color:'var(--cream-30)',letterSpacing:'0.06em',
            }}>{t}</span>
          ))}
        </div>

        <style>{`@keyframes rpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.65)}}`}</style>
      </motion.div>
    </section>
  );
}
