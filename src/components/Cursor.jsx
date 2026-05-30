import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top = e.clientY + 'px';
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.11;
      ring.current.y += (pos.current.y - ring.current.y) * 0.11;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px';
        ringRef.current.style.top = ring.current.y + 'px';
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    const onEnter = () => {
      if (cursorRef.current) { cursorRef.current.style.width = '14px'; cursorRef.current.style.height = '14px'; }
      if (ringRef.current) { ringRef.current.style.width = '52px'; ringRef.current.style.height = '52px'; ringRef.current.style.borderColor = 'rgba(232,118,58,0.8)'; }
    };
    const onLeave = () => {
      if (cursorRef.current) { cursorRef.current.style.width = '8px'; cursorRef.current.style.height = '8px'; }
      if (ringRef.current) { ringRef.current.style.width = '34px'; ringRef.current.style.height = '34px'; ringRef.current.style.borderColor = 'rgba(232,118,58,0.35)'; }
    };

    window.addEventListener('mousemove', onMove);
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} style={{
        position:'fixed',width:'8px',height:'8px',
        background:'#e8763a',borderRadius:'50%',
        pointerEvents:'none',zIndex:9999,
        transform:'translate(-50%,-50%)',
        transition:'width 0.25s,height 0.25s,background 0.25s',
        mixBlendMode:'screen',
      }}/>
      <div ref={ringRef} style={{
        position:'fixed',width:'34px',height:'34px',
        border:'1px solid rgba(232,118,58,0.35)',borderRadius:'50%',
        pointerEvents:'none',zIndex:9998,
        transform:'translate(-50%,-50%)',
        transition:'width 0.3s,height 0.3s,border-color 0.3s',
      }}/>
    </>
  );
}
