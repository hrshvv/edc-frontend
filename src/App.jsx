import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '@/components/layout/navbar/Navbar';
import BottomNavbar from '@/components/layout/navbar/BottomNavbar';
import ScrollToTop from '@/components/layout/ScrollToTop';

const Main = lazy(() => import('@/pages/home/Main'));
const Team = lazy(() => import('@/pages/Team'));
const Events = lazy(() => import('@/pages/Events'));
const EventDetail = lazy(() => import('@/pages/EventDetail'));
const FP_EventFlow = lazy(() => import('@/pages/founders-pit/FP_EventFlow'));
const About = lazy(() => import('@/pages/About'));
const Live = lazy(() => import('@/pages/Live'));
const Orientation = lazy(() => import('@/pages/Orientation'));
const Eureka2026 = lazy(() => import('@/pages/eureka/Eureka2026'));
const Recruitment2026 = lazy(() => import('@/pages/recruitment/Recruitment2026'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 z-50 md:w-[80%] w-full p-4">
        <Navbar />
      </div>
      <div className="pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-0">
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/team" element={<Team />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/eureka-2026/live" element={<Live />} />
            <Route path="/live" element={<Live />} />
            <Route path="/founders-pit-event" element={<FP_EventFlow />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/orientation" element={<Orientation />} />
            <Route path="/eureka-2026" element={<Eureka2026 />} />
            <Route path="/recruitment-2026" element={<Recruitment2026 />} />
            <Route path="/recruitment 2026" element={<Navigate to="/recruitment-2026" replace />} />
            <Route path="/recruitment%202026" element={<Navigate to="/recruitment-2026" replace />} />
            <Route path="/recruitment" element={<Navigate to="/recruitment-2026" replace />} />
            <Route path="/recruitments" element={<Navigate to="/recruitment-2026" replace />} />
            <Route path="/recruitment2026" element={<Navigate to="/recruitment-2026" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      <BottomNavbar />
    </Router>
  );
}

export default App;