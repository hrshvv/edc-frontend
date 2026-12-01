import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '@/lib/animations';
import { TIMELINE_DATA_1ST, TIMELINE_DATA_2ND } from './recruitmentData';

export const FloatingParticle = ({ delay, size, x, duration }) => (
  <div
    className="absolute rounded-full pointer-events-none will-change-transform"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      bottom: '-5%',
      background: 'radial-gradient(circle, rgba(204,255,0,0.6) 0%, transparent 70%)',
      animation: `rct-floatUp ${duration}s ease-in-out ${delay}s infinite`,
    }}
  />
);

export const HeroMouseOrb = ({ containerRef }) => {
  const orbRef = useRef(null);

  useEffect(() => {
    let animationFrameId = null;
    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let rect = null;

    const updateRect = () => {
      if (containerRef.current) {
        rect = containerRef.current.getBoundingClientRect();
      }
    };
    updateRect();

    const handleMouseMove = (e) => {
      if (!rect) updateRect();
      if (!rect) return;
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (currentX === -1000) {
        currentX = targetX;
        currentY = targetY;
      }
    };

    const updateLoop = () => {
      if (currentX !== -1000) {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(${currentX - 300}px, ${currentY - 300}px, 0)`;
        }
      }
      animationFrameId = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });
    animationFrameId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [containerRef]);

  return (
    <div
      ref={orbRef}
      className="hidden md:block absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(204,255,0,0.12) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)',
      }}
    />
  );
};

export const LimeCurtain = ({ left, opacity, width, delay, className }) => (
  <div
    className={cn('absolute top-0 h-full pointer-events-none', className)}
    style={{
      left: `${left}%`,
      width: `${width}px`,
      background: `linear-gradient(180deg, rgba(204,255,0,${opacity}) 0%, rgba(255,255,255,${opacity * 0.4}) 50%, transparent 100%)`,
      filter: 'blur(10px)',
      animation: `rct-curtainPulse 4s ease-in-out ${delay}s infinite alternate`,
    }}
  />
);

export const SectionLabel = ({ children }) => (
  <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3 mb-4">
    <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#CCFF00]" />
    <span
      className="text-[#CCFF00] text-[11px] sm:text-xs font-black tracking-[0.25em] uppercase"
      style={{ fontFamily: 'IBM Plex Mono, monospace' }}
    >
      {children}
    </span>
    <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#CCFF00]" />
  </motion.div>
);

export const HugeTimeline = ({ activeTab = '1st', setActiveTab }) => {
  const containerRef = useRef(null);
  const [localTab, setLocalTab] = useState('1st');
  const currentTab = setActiveTab ? activeTab : localTab;
  const handleTabChange = setActiveTab ? setActiveTab : setLocalTab;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const timelineData = currentTab === '1st' ? TIMELINE_DATA_1ST : TIMELINE_DATA_2ND;

  return (
    <section
      id="recruitment-timeline"
      ref={containerRef}
      className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-[#001D99] to-[#0025B8] border-t border-white/15"
    >
      <div className="absolute inset-0 rct-grid-bg opacity-20 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <SectionLabel>Battle Timeline</SectionLabel>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-6xl font-black text-white mt-3">
            Register. Compete. <span className="rct-subtitle">Join.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-white/70 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            Track every critical deadline. Every milestone is a step closer to becoming part of EDC.
          </motion.p>

          <div className="flex justify-center mt-8">
            <div className="inline-flex rounded-full p-1.5 bg-white/10 border border-white/25 backdrop-blur-md shadow-xl">
              {['1st', '2nd'].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => handleTabChange(yr)}
                  className={cn(
                    'px-6 sm:px-10 py-2.5 rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 cursor-pointer',
                    currentTab === yr
                      ? 'bg-[#CCFF00] text-black shadow-[0_0_25px_rgba(204,255,0,0.4)]'
                      : 'text-white/70 hover:text-white'
                  )}
                >
                  {yr === '1st' ? 'First Year' : 'Second Year'}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-white/20 rounded-full hidden md:block" />
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#CCFF00] via-white to-[#CCFF00] rounded-full hidden md:block origin-top will-change-transform"
            style={{ scaleY, filter: 'drop-shadow(0 0 15px #CCFF00)' }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-20 sm:space-y-24"
            >
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
                  className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-20 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className={`w-full md:w-1/2 flex ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                    <div className="rct-card p-7 sm:p-9 rounded-3xl w-full max-w-lg hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden text-left">
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0038FF] via-[#CCFF00] to-transparent opacity-80" />
                      <div className="absolute -top-10 -right-10 w-44 h-44 bg-[radial-gradient(circle,rgba(204,255,0,0.15)_0%,transparent_70%)] blur-2xl pointer-events-none" />
                      <div className="absolute -top-10 -right-10 p-3 opacity-5 group-hover:opacity-15 transition-opacity duration-700 blur-2xl pointer-events-none">
                        <item.icon className="h-64 w-64 text-[#0038FF]" />
                      </div>
                      <div className="flex items-center gap-2.5 mb-4 flex-wrap">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CCFF00] text-black font-black text-[10px] tracking-widest shadow-sm">
                          {item.date}
                        </div>
                        <span
                          className={cn(
                            'text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-bold border',
                            item.mode === 'OFFLINE'
                              ? 'bg-[#0038FF] text-white border-[#0038FF]'
                              : 'bg-neutral-100 text-neutral-800 border-neutral-300'
                          )}
                        >
                          {item.mode}
                        </span>
                        {item.stage && (
                          <span className="text-[10px] uppercase tracking-wider font-mono font-bold px-2.5 py-1 rounded-full bg-[#0038FF]/10 text-[#0038FF] border border-[#0038FF]/20">
                            {item.stage}
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-neutral-900 mb-3 relative z-10 group-hover:text-[#0038FF] transition-colors duration-300">
                        {item.activity}
                      </h3>
                      <p className="text-neutral-600 text-sm sm:text-base leading-relaxed relative z-10">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center size-16 sm:size-20 rounded-full border-4 border-[#0038FF] bg-[#001A99] shadow-[0_0_30px_rgba(204,255,0,0.4)] z-10 hidden md:flex transition-transform hover:scale-110 duration-300">
                    <item.icon className="size-7 sm:size-8 text-[#CCFF00]" />
                  </div>

                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export const PipelineStep = ({ number, stageBadge, title, content, isLast }) => (
  <div className="flex gap-4 sm:gap-6 items-start relative group">
    <div className="flex flex-col items-center">
      <div
        className="flex-shrink-0 size-11 sm:size-12 bg-gradient-to-br from-[#0038FF] to-[#001D99] text-[#CCFF00] font-black rounded-2xl flex items-center justify-center shadow-[0_4px_16px_rgba(0,56,255,0.35)] text-xs sm:text-sm group-hover:scale-105 group-hover:border-[#CCFF00] transition-all border border-white/20"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {number}
      </div>
      {!isLast && (
        <div className="w-0.5 h-full bg-gradient-to-b from-[#0038FF]/40 via-[#CCFF00]/60 to-neutral-200 mt-2.5 min-h-[50px]" />
      )}
    </div>
    <div className={cn('flex-1', !isLast ? 'pb-8 sm:pb-9' : 'pb-2')}>
      <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
        <h4 className="text-lg sm:text-2xl font-black text-neutral-900 group-hover:text-[#0038FF] transition-colors tracking-wide">
          {title}
        </h4>
        {stageBadge && (
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0038FF]/10 text-[#0038FF] border border-[#0038FF]/20">
            {stageBadge}
          </span>
        )}
      </div>
      <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">{content}</p>
    </div>
  </div>
);
