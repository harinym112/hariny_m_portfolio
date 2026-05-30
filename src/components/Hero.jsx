import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function CountUp({ target, decimals = 0, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 4);
          setVal(target * ease);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{decimals > 0 ? val.toFixed(decimals) : Math.floor(val)}{suffix}</span>;
}

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.13 } } };
const fadeUp  = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16,1,0.3,1] } } };
const fadeIn  = { hidden: { opacity: 0 },         visible: { opacity: 1, transition: { duration: 1.2, ease: 'easeOut' } } };

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight:'100vh', display:'flex', alignItems:'center',
      padding:'0 10vw', position:'relative', overflow:'hidden',
      background:`
        radial-gradient(ellipse 70% 70% at 90% 40%, rgba(120,80,200,0.07) 0%, transparent 65%),
        radial-gradient(ellipse 50% 50% at 10% 80%, rgba(201,151,74,0.06) 0%, transparent 60%),
        radial-gradient(ellipse 35% 35% at 50% 10%, rgba(201,151,74,0.04) 0%, transparent 60%),
        var(--bg)
      `,
    }}>

      {/* Fine grid */}
      <div style={{
        position:'absolute',inset:0,
        backgroundImage:`
          linear-gradient(var(--cream-04) 1px, transparent 1px),
          linear-gradient(90deg, var(--cream-04) 1px, transparent 1px)
        `,
        backgroundSize:'72px 72px',
        maskImage:'radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)',
        pointerEvents:'none',
      }}/>

      {/* Animated scan line */}
      <motion.div
        animate={{ y: ['0vh', '105vh'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear', repeatDelay: 5 }}
        style={{
          position:'absolute',left:0,right:0,height:'1px',top:0,
          background:'linear-gradient(90deg,transparent 5%,rgba(201,151,74,0.12) 30%,rgba(201,151,74,0.25) 50%,rgba(201,151,74,0.12) 70%,transparent 95%)',
          pointerEvents:'none',zIndex:2,
        }}
      />

      {/* Left side: main copy */}
      <motion.div variants={stagger} initial="hidden" animate="visible"
        style={{ zIndex:3, position:'relative', maxWidth:'680px' }}>

        <motion.div variants={fadeUp} style={{
          fontSize:'0.72rem',letterSpacing:'0.4em',
          textTransform:'uppercase',color:'var(--gold)',
          marginBottom:'32px',
          display:'flex',alignItems:'center',gap:'16px',
        }}>
          <span style={{width:'48px',height:'1px',background:'var(--gold)',display:'inline-block'}}/>
          AI · Data Science · Cybersecurity
        </motion.div>

        <motion.h1 variants={fadeUp} style={{
          fontFamily:'var(--display)',
          fontSize:'clamp(5rem,11vw,10rem)',
          fontWeight:300,lineHeight:0.88,
          color:'var(--cream)',letterSpacing:'-0.025em',
        }}>
          Hariny
          <br />
          <span style={{
            color:'var(--gold)',fontStyle:'italic',
            textShadow:'0 0 80px rgba(201,151,74,0.25)',
          }}>M.</span>
        </motion.h1>

        <motion.div variants={fadeUp} style={{
          marginTop:'36px',
          display:'flex',alignItems:'center',gap:'0',
          fontSize:'0.75rem',letterSpacing:'0.3em',
          textTransform:'uppercase',color:'var(--cream-30)',
        }}>
          {['Deep Learning','Computer Vision','NLP','Full-Stack AI'].map((t,i,a) => (
            <span key={t} style={{display:'flex',alignItems:'center',gap:'0'}}>
              <span style={{color: 'var(--cream-50)'}}>{t}</span>
              {i < a.length-1 && <span style={{margin:'0 14px',color:'var(--gold)',opacity:0.5}}>×</span>}
            </span>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} style={{
          marginTop:'38px',maxWidth:'480px',
          fontSize:'0.92rem',lineHeight:2.05,
          color:'var(--cream-50)',
          borderLeft:'1px solid var(--gold-dim)',
          paddingLeft:'22px',
        }}>
          B.Tech Graduate (2026) in AI & Data Science with Honours in Cybersecurity.
          Journal paper under review. I build end-to-end systems — from RF signal
          pipelines to encrypted chat apps — all open-source on GitHub.
        </motion.p>

        <motion.div variants={fadeUp} style={{ marginTop:'52px',display:'flex',gap:'16px',flexWrap:'wrap' }}>
          <a href="#projects" data-hover="true" style={{
            padding:'15px 40px',
            background:'var(--gold)',
            color:'var(--bg)',fontSize:'0.74rem',
            letterSpacing:'0.25em',textTransform:'uppercase',
            border:'none',cursor:'none',textDecoration:'none',
            fontFamily:'var(--mono)',fontWeight:500,
            transition:'transform 0.3s,box-shadow 0.3s',
            display:'inline-block',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 18px 50px rgba(201,151,74,0.3)'; }}
          onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}
          >View Work</a>

          <a href="#contact" data-hover="true" style={{
            padding:'15px 40px',background:'transparent',
            color:'var(--cream-50)',fontSize:'0.74rem',
            letterSpacing:'0.25em',textTransform:'uppercase',
            border:'1px solid var(--cream-15)',cursor:'none',textDecoration:'none',
            fontFamily:'var(--mono)',
            transition:'border-color 0.3s,color 0.3s',
            display:'inline-block',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--gold-dim)'; e.currentTarget.style.color='var(--cream)'; }}
          onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--cream-15)'; e.currentTarget.style.color='var(--cream-50)'; }}
          >Get in Touch</a>
        </motion.div>
      </motion.div>

      {/* Right side: stats */}
      <motion.div
        variants={stagger} initial="hidden" animate="visible"
        style={{
          position:'absolute',right:'8vw',top:'50%',transform:'translateY(-50%)',
          display:'flex',flexDirection:'column',gap:'3px',zIndex:3,
        }}
      >
        {[
          { num:96, suffix:'%', decimals:0, label:'Detection Accuracy', sub:'Drone Classification' },
          { num:7.98, suffix:'', decimals:2, label:'CGPA / 10.0', sub:'Mepco Schlenk' },
          { num:7, suffix:'', decimals:0, label:'Projects Built', sub:'Open-source' },
          { num:10, suffix:'+', decimals:0, label:'Certifications', sub:'Verified' },
        ].map((s, i) => (
          <motion.div key={i}
            variants={{ hidden:{opacity:0,x:40}, visible:{opacity:1,x:0,transition:{duration:0.9,delay:0.6+i*0.1,ease:[0.16,1,0.3,1]}} }}
            data-hover="true"
            style={{
              background:'rgba(237,229,216,0.025)',
              border:'1px solid var(--cream-07)',
              backdropFilter:'blur(24px)',
              padding:'20px 28px 18px',minWidth:'182px',
              position:'relative',overflow:'hidden',
              transition:'border-color 0.3s,transform 0.3s',cursor:'none',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(201,151,74,0.3)'; e.currentTarget.style.transform='translateX(-4px)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--cream-07)'; e.currentTarget.style.transform=''; }}
          >
            <div style={{
              position:'absolute',top:0,left:0,width:'2px',height:'100%',
              background:'linear-gradient(to bottom,var(--gold),transparent)',
              opacity:0.6,
            }}/>
            <div style={{
              fontFamily:'var(--display)',
              fontSize:'2.6rem',fontWeight:300,
              color:'var(--gold)',lineHeight:1,
              letterSpacing:'-0.02em',
            }}>
              <CountUp target={s.num} decimals={s.decimals} suffix={s.suffix} duration={1800}/>
            </div>
            <div style={{
              fontSize:'0.66rem',letterSpacing:'0.18em',
              textTransform:'uppercase',color:'var(--cream-50)',marginTop:'8px',
            }}>{s.label}</div>
            <div style={{
              fontSize:'0.62rem',letterSpacing:'0.1em',
              color:'var(--cream-30)',marginTop:'2px',
            }}>{s.sub}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom line */}
      <div style={{
        position:'absolute',bottom:0,left:0,right:0,height:'1px',
        background:'linear-gradient(90deg,transparent,rgba(201,151,74,0.2) 30%,rgba(201,151,74,0.5) 50%,rgba(201,151,74,0.2) 70%,transparent)',
      }}/>
    </section>
  );
}
