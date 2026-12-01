import React, { useEffect } from 'react';
import {
  Hero,
  About,
  TheEdge,
  ParticipationReach,
  JudgesMentors,
  TheGauntlet,
  PhotoHighlights,
  Footer,
} from './FPSections';

/* ── ROOT ─────────────────────────────────────────── */
export default function FP_EventPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
        @keyframes floatUp {
          0%   { transform: translateY(0) scale(1); opacity: 0; }
          10%  { opacity: .8; }
          90%  { opacity: .2; }
          100% { transform: translateY(-100vh) scale(.3); opacity: 0; }
        }
        @keyframes curtainPulse {
          0%   { opacity: .3; transform: scaleY(.95); }
          100% { opacity: .7; transform: scaleY(1.05); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gridMove {
          0%   { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }
        .fp-subtitle {
          background: linear-gradient(90deg, #904EB0, #D776FF, #904EB0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .fp-card {
          background: linear-gradient(135deg, rgba(27,0,43,.8) 0%, rgba(36,0,64,.6) 100%);
          border: 1px solid rgba(123,47,190,.2);
          backdrop-filter: blur(20px);
          animation: borderGlow 4s ease-in-out infinite;
          transition: all .4s cubic-bezier(.4,0,.2,1);
        }
        @keyframes borderGlow {
          0%, 100% { border-color: rgba(123,47,190,.2); }
          50%      { border-color: rgba(215,118,255,.35); }
        }
        .fp-card:hover {
          border-color: rgba(215,118,255,.5);
          box-shadow: 0 20px 40px rgba(94,12,159,.25), 0 0 30px rgba(215,118,255,.08);
        }
        .fp-btn-primary {
          background: linear-gradient(135deg, #5E0C9F 0%, #7B2FBE 50%, #904EB0 100%);
          box-shadow: 0 4px 20px rgba(94,12,159,.4);
          transition: all .3s ease;
          border: none;
          cursor: pointer;
        }
        .fp-btn-primary:hover {
          box-shadow: 0 8px 30px rgba(123,47,190,.6), 0 0 20px rgba(215,118,255,.3);
          transform: scale(1.04);
        }
        .fp-grid-bg {
          background-image:
            linear-gradient(rgba(123,47,190,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(123,47,190,.05) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: gridMove 20s linear infinite;
        }
      `}</style>

      <div className="w-full min-h-screen bg-[#000000] text-white overflow-hidden font-sans">
        <Hero />
        <About />
        <TheEdge />
        <ParticipationReach />
        <JudgesMentors />
        <TheGauntlet />
        <PhotoHighlights />
        <Footer />
      </div>
    </>
  );
}
