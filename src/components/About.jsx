import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data/portfolio.js';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:28 },
  visible:{ opacity:1, y:0, transition:{ duration:0.9, delay, ease:[0.16,1,0.3,1] } },
});

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="about" ref={ref} style={{
      padding:'140px 10vw',
      display:'grid', gridTemplateColumns:'1fr 1fr', gap:'90px', alignItems:'start',
      background:`
        radial-gradient(ellipse 55% 65% at 100% 60%, rgba(201,151,74,0.05) 0%, transparent 70%),
        var(--bg-warm)
      `,
      position:'relative',zIndex:2,
    }}>

      <div>
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}
          className="section-label">
          <span className="num">01</span> About
        </motion.div>

        <motion.h2 variants={fadeUp(0.1)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            fontFamily:'var(--display)',
            fontSize:'clamp(2.6rem,4.8vw,4.2rem)',
            fontWeight:300,lineHeight:1.08,color:'var(--cream)',
          }}>
          Engineer who<br />
          <em style={{color:'var(--gold)',fontStyle:'italic'}}>ships</em>, not just<br />prototypes.
        </motion.h2>

        <motion.div variants={fadeUp(0.18)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            width:'42px',height:'1px',
            background:'var(--gold-dim)',
            margin:'28px 0',
          }}/>

        {[
          "B.Tech Graduate (2026) from Mepco Schlenk Engineering College with Honours in Cybersecurity (CGPA 7.98). Proficient in PyTorch, TensorFlow, OpenCV, and MediaPipe across computer vision, NLP, and gesture recognition.",
          "Authored a peer-reviewed journal paper on RF-based drone detection — among a rare cohort of freshers with research under review. Every project is built end-to-end: from data pipeline to a working, open-source codebase on GitHub.",
          "Outside the lab: Secretary of NSS coordinating 100+ volunteers, two-time Smart India Hackathon participant, and multi-award winner at national paper presentations.",
        ].map((p, i) => (
          <motion.p key={i} variants={fadeUp(0.24+i*0.08)} initial="hidden" animate={inView?'visible':'hidden'}
            style={{
              fontSize:'0.92rem',lineHeight:2.0,
              color:'var(--cream-50)',
              marginTop:'18px',
            }}>
            {p}
          </motion.p>
        ))}

        {/* Education pill */}
        <motion.div variants={fadeUp(0.46)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            marginTop:'38px',
            display:'inline-flex',
            flexDirection:'column',gap:'4px',
            padding:'18px 24px',
            border:'1px solid var(--cream-07)',
            background:'var(--cream-04)',
            position:'relative',
          }}>
          <div style={{
            position:'absolute',top:0,left:0,right:0,height:'1px',
            background:'linear-gradient(90deg,var(--gold),transparent)',
          }}/>
          <span style={{fontSize:'0.68rem',letterSpacing:'0.22em',color:'var(--gold)',textTransform:'uppercase'}}>Education</span>
          <span style={{fontFamily:'var(--display)',fontSize:'1.05rem',color:'var(--cream)',marginTop:'2px'}}>
            B.Tech — AI & Data Science (Hons. Cybersecurity)
          </span>
          <span style={{fontSize:'0.72rem',color:'var(--cream-30)',letterSpacing:'0.04em'}}>
            Mepco Schlenk Engineering College · 2022–2026
          </span>
        </motion.div>
      </div>

      {/* Skills */}
      <div style={{ display:'flex',flexDirection:'column',gap:'2px', paddingTop:'8px' }}>
        <motion.div variants={fadeUp(0.05)} initial="hidden" animate={inView?'visible':'hidden'}
          style={{
            fontSize:'0.68rem',letterSpacing:'0.3em',
            textTransform:'uppercase',color:'var(--cream-30)',
            marginBottom:'18px',
          }}>
          Technical Arsenal
        </motion.div>
        {skills.map((s, i) => (
          <motion.div key={s.cat}
            variants={fadeUp(0.1+i*0.08)} initial="hidden" animate={inView?'visible':'hidden'}
            data-hover="true"
            style={{
              background:'var(--cream-04)',
              border:'1px solid var(--cream-07)',
              padding:'20px 24px',position:'relative',overflow:'hidden',
              transition:'border-color 0.3s,transform 0.3s',cursor:'none',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(201,151,74,0.25)'; e.currentTarget.style.transform='translateX(6px)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--cream-07)'; e.currentTarget.style.transform=''; }}
          >
            <div style={{
              position:'absolute',top:0,bottom:0,left:0,width:'2px',
              background:'var(--gold)',transition:'opacity 0.3s',opacity:0,
            }} className="skill-side-bar"/>
            <div style={{
              fontSize:'0.66rem',letterSpacing:'0.24em',textTransform:'uppercase',
              color:'var(--gold)',marginBottom:'12px',
            }}>{s.cat}</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
              {s.items.map(item => (
                <span key={item} style={{
                  fontSize:'0.69rem',padding:'5px 13px',
                  background:'rgba(237,229,216,0.04)',
                  border:'1px solid var(--cream-07)',
                  color:'var(--cream-50)',letterSpacing:'0.06em',
                }}>{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        [data-hover="true"]:hover .skill-side-bar { opacity: 1 !important; }
      `}</style>
    </section>
  );
}
