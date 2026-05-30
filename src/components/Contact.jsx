import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = (delay=0) => ({
  hidden:{ opacity:0, y:30 },
  visible:{ opacity:1, y:0, transition:{ duration:0.9, delay, ease:[0.16,1,0.3,1] } },
});

const links = [
  {
    href:'mailto:aishuhariny@gmail.com',label:'Email',
    icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>,
    detail:'aishuhariny@gmail.com',
  },
  {
    href:'https://linkedin.com/in/harinym11204',label:'LinkedIn',
    icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.73a1.77 1.77 0 110-3.54 1.77 1.77 0 010 3.54zM20 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V8h3v1.77C14.4 7.4 20 7.22 20 12.3V19z"/></svg>,
    detail:'linkedin.com/in/harinym11204',
  },
  {
    href:'https://github.com/harinym112',label:'GitHub',
    icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>,
    detail:'github.com/harinym112',
  },
  {
    href:'tel:+916383426269',label:'Phone',
    icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>,
    detail:'+91 63834 26269',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="contact" ref={ref} style={{
      padding:'140px 10vw 180px',
      display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',
      background:`
        radial-gradient(ellipse 70% 65% at 50% 50%, rgba(201,151,74,0.04) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 50% 100%, rgba(120,80,200,0.05) 0%, transparent 60%),
        var(--bg)
      `,
      position:'relative',zIndex:2,
    }}>
      <motion.div variants={fadeUp(0)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          fontSize:'0.58rem',letterSpacing:'0.38em',textTransform:'uppercase',
          color:'var(--gold)',display:'flex',alignItems:'center',gap:'16px',marginBottom:'22px',
        }}>
        <span style={{width:'28px',height:'1px',background:'var(--gold)',display:'inline-block'}}/>
        <span style={{color:'var(--gold-dim)'}}>06</span> Contact
        <span style={{width:'28px',height:'1px',background:'var(--gold)',display:'inline-block'}}/>
      </motion.div>

      <motion.h2 variants={fadeUp(0.08)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          fontFamily:'var(--display)',
          fontSize:'clamp(3.2rem,6.5vw,6rem)',fontWeight:300,lineHeight:1.02,color:'var(--cream)',
        }}>
        Let's Build<br />Something <em style={{color:'var(--gold)',fontStyle:'italic'}}>Real</em>
      </motion.h2>

      <motion.p variants={fadeUp(0.16)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          fontSize:'0.8rem',lineHeight:2.05,color:'var(--cream-50)',
          maxWidth:'460px',marginTop:'28px',
        }}>
        Open to AI/ML engineering roles, research collaborations, and security-conscious product work.
        I build end-to-end systems — from research to code. Let's talk.
      </motion.p>

      <motion.div variants={fadeUp(0.24)} initial="hidden" animate={inView?'visible':'hidden'}
        style={{
          display:'grid',
          gridTemplateColumns:'repeat(2,1fr)',
          gap:'2px',marginTop:'56px',width:'100%',maxWidth:'620px',
        }}
      >
        {links.map(l => (
          <a key={l.href} href={l.href}
            target={l.href.startsWith('http')?'_blank':'_self'}
            data-hover="true"
            style={{
              display:'flex',flexDirection:'column',alignItems:'flex-start',
              gap:'6px',
              padding:'22px 26px',
              background:'var(--cream-04)',
              border:'1px solid var(--cream-07)',
              color:'var(--cream-30)',fontSize:'0.63rem',
              letterSpacing:'0.15em',textTransform:'uppercase',
              textDecoration:'none',
              cursor:'none',
              transition:'border-color 0.3s,color 0.3s,transform 0.3s,background 0.3s',
              position:'relative',overflow:'hidden',
            }}
            onMouseEnter={e=>{
              e.currentTarget.style.borderColor='rgba(201,151,74,0.3)';
              e.currentTarget.style.color='var(--cream)';
              e.currentTarget.style.transform='translateY(-3px)';
              e.currentTarget.style.background='rgba(201,151,74,0.04)';
            }}
            onMouseLeave={e=>{
              e.currentTarget.style.borderColor='var(--cream-07)';
              e.currentTarget.style.color='var(--cream-30)';
              e.currentTarget.style.transform='';
              e.currentTarget.style.background='var(--cream-04)';
            }}
          >
            <div style={{display:'flex',alignItems:'center',gap:'9px',color:'var(--gold)'}}>
              {l.icon}
              <span style={{color:'inherit',fontSize:'0.6rem',letterSpacing:'0.22em'}}>{l.label}</span>
            </div>
            <span style={{
              fontFamily:'var(--display)',fontSize:'0.95rem',
              color:'var(--cream-50)',letterSpacing:'0',textTransform:'none',
              fontWeight:300,
            }}>{l.detail}</span>
          </a>
        ))}
      </motion.div>
    </section>
  );
}
