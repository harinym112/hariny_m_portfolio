import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { achievements } from '../data/portfolio.js';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:28 },
  visible:{ opacity:1, y:0, transition:{ duration:0.85, delay, ease:[0.16,1,0.3,1] } },
});

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="achievements" ref={ref} style={{
      padding:'140px 10vw',
      background:`
        radial-gradient(ellipse 55% 50% at 100% 50%, rgba(201,151,74,0.04) 0%, transparent 70%),
        var(--bg-warm)
      `,
      position:'relative',zIndex:2,
    }}>
      <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}
        className="section-label">
        <span className="num">05</span> Achievements
      </motion.div>

      <motion.h2 variants={fadeUp(0.08)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          fontFamily:'var(--display)',
          fontSize:'clamp(2.6rem,4.8vw,4.2rem)',
          fontWeight:300,lineHeight:1.08,color:'var(--cream)',marginBottom:'56px',
        }}>
        Milestones &<br /><em style={{color:'var(--gold)',fontStyle:'italic'}}>Leadership</em>
      </motion.h2>

      <div style={{ display:'flex',flexDirection:'column',gap:'2px' }}>
        {achievements.map((a, i) => (
          <motion.div key={i}
            variants={fadeUp(0.08+i*0.07)} initial="hidden" animate={inView?'visible':'hidden'}
            data-hover="true"
            style={{
              display:'grid',
              gridTemplateColumns:'64px 1fr auto',
              alignItems:'center',gap:'32px',
              padding:'28px 32px',
              background:'var(--cream-04)',
              border:'1px solid var(--cream-07)',
              cursor:'none',
              transition:'border-color 0.3s,background 0.3s,transform 0.3s',
              position:'relative',
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.borderColor='rgba(201,151,74,0.25)';
              e.currentTarget.style.transform='translateX(8px)';
              e.currentTarget.style.background='rgba(201,151,74,0.03)';
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.borderColor='var(--cream-07)';
              e.currentTarget.style.transform='';
              e.currentTarget.style.background='var(--cream-04)';
            }}
          >
            {/* Left accent */}
            <div style={{
              position:'absolute',left:0,top:0,bottom:0,width:'2px',
              background:'var(--gold)',
              transform:'scaleY(0)',transition:'transform 0.3s ease',
              transformOrigin:'bottom',
            }} className="ach-bar"/>

            <div style={{
              fontFamily:'var(--display)',
              fontSize:'2.1rem',color:'rgba(201,151,74,0.15)',fontWeight:300,
              letterSpacing:'-0.02em',
            }}>0{i+1}</div>

            <div
              style={{fontSize:'0.9rem',lineHeight:1.8,color:'var(--cream-50)'}}
              dangerouslySetInnerHTML={{__html: a.text.replace('<strong>','<strong style="color:var(--cream);font-weight:500">') }}
            />

            <div style={{
              fontSize:'0.64rem',letterSpacing:'0.16em',textTransform:'uppercase',
              color:'var(--gold)',border:'1px solid rgba(201,151,74,0.25)',
              padding:'6px 14px',whiteSpace:'nowrap',flexShrink:0,
            }}>{a.badge}</div>
          </motion.div>
        ))}
      </div>

      <style>{`
        [data-hover="true"]:hover .ach-bar { transform: scaleY(1) !important; }
      `}</style>
    </section>
  );
}
