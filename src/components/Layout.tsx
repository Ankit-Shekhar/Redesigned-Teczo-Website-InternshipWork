import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Loader } from './Loader';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  const [loading, setLoading] = useState(true);

  // Read loading preference to prevent re-triggering loader on sub-page routing clicks
  useEffect(() => {
    const isLoadedBefore = sessionStorage.getItem('loaded-before');
    if (isLoadedBefore) {
      setLoading(false);
    }
  }, []);

  const handleLoaderComplete = () => {
    setLoading(false);
    sessionStorage.setItem('loaded-before', 'true');
  };

  if (loading) {
    return <Loader onComplete={handleLoaderComplete} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-text-base transition-colors duration-350">
      {/* Scroll-to-Top utility inside Router */}
      <ScrollToTop />

      {/* Global Header Navigation */}
      <Navbar />

      {/* Core viewport container */}
      <main className="flex-grow pt-24 pb-10">
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating WhatsApp Action Trigger */}
      <a
        href="https://wa.me/917337692174"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-lg hover:scale-110 transition-transform duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="fill-white text-[#25D366] group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </div>
  );
}
