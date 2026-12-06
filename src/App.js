import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import Snowfall from 'react-snowfall';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';
import About from './pages/About';
import Ministry from './pages/Ministry';
import Boys from './pages/Boys';
import Retreats from './pages/Retreat';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Admin from './pages/Admin';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import { PageTransition, ScrollProgress } from './components/motion';
import { EVENTS_QUERY, NEXT_EVENT_QUERY, POSTS_QUERY, POST_QUERY, prefetch } from './lib/sanity';

// Start loading CMS content immediately, while the intro screen plays.
prefetch(NEXT_EVENT_QUERY);
prefetch(EVENTS_QUERY);
prefetch(POSTS_QUERY);
const postMatch = window.location.pathname.match(/^\/blog\/([^/]+)/);
if (postMatch) prefetch(POST_QUERY, { slug: decodeURIComponent(postMatch[1]) });

const pages = [
  { path: '/', element: <Home /> },
  { path: '/about-us', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/contact-us', element: <Contact /> },
  { path: '/ministry', element: <Ministry /> },
  { path: '/boys', element: <Boys /> },
  { path: '/retreat', element: <Retreats /> },
  { path: '/blog', element: <Blog /> },
  { path: '/blog/:slug', element: <BlogPost /> },
];

// Show the snow only during the Christmas season (December).
const isChristmasSeason = new Date().getMonth() === 11;

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <Routes location={location} key={location.pathname}>
        {pages.map(({ path, element }) => (
          <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
        ))}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          {isChristmasSeason && (
            <Snowfall
              snowflakeCount={70}
              color="rgba(255,255,255,0.85)"
              radius={[0.5, 2.5]}
              speed={[0.5, 1.5]}
              style={{ position: 'fixed', width: '100vw', height: '100vh', zIndex: 55, pointerEvents: 'none' }}
            />
          )}
          <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
          {!loading && (
            <>
              <ScrollProgress />
              <Navbar />
              <main>
                <AnimatedRoutes />
              </main>
              <Footer />
            </>
          )}
        </Router>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
