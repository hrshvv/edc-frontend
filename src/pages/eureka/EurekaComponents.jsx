import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  scaleIn,
} from '@/lib/animations';

export const SectionLabel = ({ children }) => (
  <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
    <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#05B1DE]" />
    <span className="text-[#05B1DE] text-xs font-bold tracking-[0.25em] uppercase eureka-mono">
      {children}
    </span>
    <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#05B1DE]" />
  </motion.div>
);

export const GlowCard = ({ children, className = '', glowColor = '#05B1DE' }) => (
  <div
    className={`relative group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-white/20 ${className}`}
  >
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
      style={{ boxShadow: `inset 0 0 60px 0 ${glowColor}18, 0 0 40px 0 ${glowColor}10` }}
    />
    <div className="relative z-10">{children}</div>
  </div>
);

export const StatPill = ({ val, label, color = '#05B1DE' }) => (
  <motion.div
    variants={scaleIn}
    className="flex flex-col items-center gap-1 px-5 py-5 rounded-xl bg-white/[0.03] border border-white/8 hover:border-white/20 transition-all duration-300 group"
  >
    <span
      className="text-3xl font-black tracking-tight group-hover:scale-110 transition-transform duration-300"
      style={{ color }}
    >
      {val}
    </span>
    <span className="text-xs text-neutral-500 font-medium text-center leading-tight">{label}</span>
  </motion.div>
);

export const Eureka2025Media = ({ poster, gallery }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!poster && (!gallery || gallery.length === 0)) return null;

  const openLightbox = (index) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const goNext = () => setActiveIndex((prev) => (prev + 1) % gallery.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={staggerContainer}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3 items-start"
      >
        {poster && (
          <motion.div variants={fadeInLeft}>
            <GlowCard className="p-4 sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#05B1DE] mb-4 eureka-mono">
                Event Poster
              </p>
              <div className="relative rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={poster}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110"
                  style={{ filter: 'blur(30px) brightness(0.35) saturate(1.3)' }}
                />
                <div className="absolute inset-0 bg-black/25" />
                <img
                  src={poster}
                  alt="Eureka! Road to Enterprise 2025 poster"
                  className="relative z-10 max-w-full max-h-[280px] sm:max-h-[340px] object-contain rounded-lg"
                />
              </div>
            </GlowCard>
          </motion.div>
        )}

        {gallery?.length > 0 && (
          <motion.div variants={fadeInRight} className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#05B1DE] eureka-mono">
              Event Photos
            </p>
            <GlowCard className="p-3 sm:p-4">
              <button
                type="button"
                onClick={() => openLightbox(activeIndex)}
                className="relative w-full overflow-hidden rounded-xl cursor-pointer group min-h-[180px] sm:min-h-[220px]"
              >
                <img
                  src={gallery[activeIndex].image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110"
                  style={{ filter: 'blur(30px) brightness(0.35) saturate(1.3)' }}
                />
                <div className="absolute inset-0 bg-black/20" />
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndex}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    src={gallery[activeIndex].image}
                    alt={`Eureka 2025 event photo ${activeIndex + 1}`}
                    className="relative z-10 w-full h-auto max-h-[200px] sm:max-h-[260px] object-contain mx-auto"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 pointer-events-none">
                  <span className="text-xs font-semibold text-white px-3 py-1.5 rounded-full bg-white/15 border border-white/20 backdrop-blur-sm">
                    View full size
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 text-[10px] font-medium text-white px-2 py-1 rounded-full bg-black/60 border border-white/10 eureka-mono">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </button>
            </GlowCard>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden transition-all duration-300"
                  style={{
                    border: activeIndex === idx ? '2px solid #05B1DE' : '2px solid rgba(255,255,255,0.08)',
                    opacity: activeIndex === idx ? 1 : 0.55,
                    transform: activeIndex === idx ? 'scale(1)' : 'scale(0.96)',
                  }}
                >
                  <img
                    src={img.image}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      <AnimatePresence>
        {lightboxOpen && gallery?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white text-xl leading-none"
              aria-label="Close gallery"
            >
              ×
            </button>
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white"
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white"
                  aria-label="Next photo"
                >
                  ›
                </button>
              </>
            )}
            <motion.img
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={gallery[activeIndex].image}
              alt={`Eureka 2025 event photo ${activeIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const EurekaCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-08-20T23:59:59').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center mt-8 mb-10">
      <div className="flex justify-center gap-4">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Minutes', value: timeLeft.minutes },
          { label: 'Seconds', value: timeLeft.seconds },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/[0.03] border border-[#05B1DE]/30 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(5,177,222,0.15)] backdrop-blur-sm mb-2">
              <span className="text-2xl sm:text-3xl font-black text-[#05B1DE] eureka-mono">
                {item.value.toString().padStart(2, '0')}
              </span>
            </div>
            <span className="text-[10px] sm:text-xs text-neutral-400 uppercase tracking-widest font-semibold">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#05B1DE] animate-pulse" />
        <span className="text-[10px] sm:text-xs text-neutral-400 uppercase tracking-widest font-semibold">
          Registration Closing
        </span>
      </div>
    </div>
  );
};
