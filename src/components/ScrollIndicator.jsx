import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTIONS = ['#hero','#about','#projects','#research','#certifications','#achievements','#contact'];

export default function ScrollIndicator() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.scrollY + window.innerHeight > document.body.scrollHeight - 200;
      setVisible(!nearBottom);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const scrollY = window.scrollY;
    for (const sel of SECTIONS) {
      const el = document.querySelector(sel);
      if (el && el.offsetTop > scrollY + 60) {
        el.scrollIntoView({ behavior: 'smooth' });
        break;
      }
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
          onClick={handleClick}
          style={{
            position:'fixed',bottom:'38px',left:'50%',
            transform:'translateX(-50%)',
            zIndex:50,cursor:'none',
            display:'flex',flexDirection:'column',
            alignItems:'center',gap:'8px',
          }}
          data-hover="true"
        >
          <span style={{
            fontSize:'0.52rem',letterSpacing:'0.3em',
            textTransform:'uppercase',color:'rgba(240,230,211,0.3)',
          }}>scroll</span>
          <div style={{
            width:'1px',height:'56px',
            background:'rgba(240,230,211,0.08)',
            overflow:'hidden',position:'relative',borderRadius:'1px',
          }}>
            <motion.div
              animate={{ y: ['-100%','220%'] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position:'absolute',top:0,left:0,
                width:'100%',height:'100%',
                background:'linear-gradient(to bottom, transparent, #e8763a, transparent)',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
