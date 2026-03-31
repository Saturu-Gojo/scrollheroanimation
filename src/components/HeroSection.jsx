import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const HeroSection = () => {
  const { scrollYProgress } = useScroll();
  const imgRef = useRef(null);
  const [imgWidth, setImgWidth]   = useState(0);
  const [imgHeight, setImgHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (imgRef.current) {
        setImgWidth(imgRef.current.offsetWidth);
        setImgHeight(imgRef.current.offsetHeight);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const isSmall  = typeof window !== 'undefined' && window.innerWidth < 640;
  const isMedium = typeof window !== 'undefined' && window.innerWidth < 1024;
  const xStart   = isSmall ? -300 : isMedium ? -450 : -600;
  const xEnd     = isSmall ?  250 : isMedium ?  350 :  800;

  const xValue  = useTransform(scrollYProgress, [0, 1], [xStart, xEnd]);
  const smoothX = useSpring(xValue, { stiffness: 50, damping: 20 });

  const clipPath = useTransform(
    smoothX,
    [xStart, xStart * 0.2, xStart * -0.3],
    ['inset(0 100% 0 0)', 'inset(0 100% 0 0)', 'inset(0 0% 0 0)']
  );

  const dashW   = isSmall ? 30 : isMedium ? 50 : 70;
  const dashGap = isSmall ? 24 : isMedium ? 36 : 55;

  const metrics = [
    { p: "39.0%",  l: "Efficiency"   },
    { p: "98.5%",  l: "Optimization" },
    { p: "45.0%",  l: "Engagement"   },
    { p: "110.5%", l: "Future-Proof" },
  ];

  return (
    <section className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden pointer-events-none">

      {/* 1. TEXT REVEAL */}
      <motion.h1
        style={{ clipPath }}
        className="
          absolute z-10 w-full text-center
          text-xl sm:text-3xl md:text-5xl lg:text-7xl xl:text-8xl
          font-extralight
          tracking-[0.2em] sm:tracking-[0.35em] md:tracking-[0.5em] lg:tracking-[0.7em] xl:tracking-[0.8em]
          text-white uppercase px-2 sm:px-4 select-none leading-tight
        "
      >
        Welcome Itzfizz
      </motion.h1>

      {/* 2. CAR + ROAD — both inside same motion.div so road moves with car */}
      <motion.div
        style={{ x: smoothX }}
        className="relative z-30 flex items-center justify-center w-full"
      >
        {/* Car */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-full scale-150 bg-cyan-500/20 blur-[60px] sm:blur-[80px] md:blur-[120px]" />
          <img
            ref={imgRef}
            src="car5.png"
            alt="McLaren"
            className="
              relative z-40 h-auto object-contain
              w-40 sm:w-56 md:w-80 lg:w-md xl:w-xl
              drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]
              md:drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]
            "
          />
        </div>

        {/* Road — starts at car right edge, width = 100vw, moves with car */}
        {imgWidth > 0 && (
          <div
            style={{
              position:  'absolute',
              left:      `calc(50% + ${imgWidth / 2}px)`,
              width:     '100vw',                // ✅ full screen width
              top:       '50%',
              transform: 'translateY(-50%)',
              height:    `${imgHeight}px`,       // same height as car
              zIndex:    20,
              overflow:  'hidden',
            }}
          >
            {/* Asphalt */}
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#080808' }} />

            {/* Grain */}
            <div
              style={{
                position:        'absolute',
                inset:           0,
                opacity:         0.08,
                backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                backgroundSize:  '10px 10px',
              }}
            />

            {/* White dashes */}
            <div
              style={{
                position:   'absolute',
                top:        '50%',
                transform:  'translateY(-50%)',
                left:       0,
                display:    'flex',
                alignItems: 'center',
                width:      '100%',
              }}
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width:           `${dashW}px`,
                    height:          '2.5px',
                    marginRight:     `${dashGap}px`,
                    flexShrink:      0,
                    backgroundColor: 'rgba(255,255,255,0.5)',
                    borderRadius:    '2px',
                  }}
                />
              ))}
            </div>

            {/* Edge lines */}
            <div style={{ position: 'absolute', top: 0,    left: 0, width: '100%', height: '2px', backgroundColor: 'rgba(255,255,255,0.12)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '2px', backgroundColor: 'rgba(255,255,255,0.12)' }} />
          </div>
        )}
      </motion.div>

      {/* 3. METRICS */}
      <div className="
        absolute bottom-4 sm:bottom-6 md:bottom-10
        left-1/2 -translate-x-1/2
        w-full max-w-6xl
        px-3 sm:px-4 md:px-6 z-50
      ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {metrics.map((m, i) => (
            <div key={i} className="bg-zinc-900/60 border border-zinc-800 rounded backdrop-blur-md p-2 sm:p-3 md:p-4">
              <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-white font-light text-center">{m.p}</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] text-cyan-500 uppercase text-center mt-1">{m.l}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HeroSection;