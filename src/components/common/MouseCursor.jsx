

import { useEffect, useRef } from 'react';

function MouseCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let lastSmokeTime = 0;
    let animationFrame;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      cursor.style.left = `${clientX}px`;
      cursor.style.top = `${clientY}px`;

      const target = e.target;

      cursor.classList.toggle(
        'mouse-hover',
        Boolean(
          target.closest(
            'button, a, input, select, textarea, .chip, [role="button"]'
          )
        )
      );

      const now = performance.now();

      // Smoke particles ko control karna
      if (now - lastSmokeTime < 35) return;

      lastSmokeTime = now;

      const smoke = document.createElement('span');
      smoke.className = 'cursor-smoke';

      smoke.style.left = `${clientX}px`;
      smoke.style.top = `${clientY}px`;

      smoke.style.setProperty('--smoke-x', `${Math.random() * 50 - 25}px`);
      smoke.style.setProperty('--smoke-y', `${Math.random() * 45 - 35}px`);
      smoke.style.setProperty('--smoke-size', `${18 + Math.random() * 22}px`);

      document.body.appendChild(smoke);

      setTimeout(() => {
        smoke.remove();
      }, 900);
    };

    const handleMouseLeave = () => {
      cursor.classList.remove('cursor-visible');
    };

    const handleMouseEnter = () => {
      cursor.classList.add('cursor-visible');
    };

    const handleFirstMove = () => {
      cursor.classList.add('cursor-visible');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      document.querySelectorAll('.cursor-smoke').forEach((item) => {
        item.remove();
      });
    };
  }, []);

  return (
    <div ref={cursorRef} className="mouse-cursor">
      <span />
    </div>
  );
}

export default MouseCursor;