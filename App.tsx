import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Stats from './components/Stats';
import WhyChooseUs from './components/WhyChooseUs';
import Performance from './components/Performance';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OutlookWidget from './components/OutlookWidget';
import Requirements from './components/Requirements';
import LoginModal from './components/LoginModal';
import { TRADE_HISTORY, BLOG_POSTS } from './constants';
import type { HistoryTrade, BlogPost } from './types';


const App: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ role: 'user' | 'admin' } | null>(null);
  
  // State for editable content
  const [stats, setStats] = useState({ accuracy: 92, profit: 125000, members: 5000 });
  const [tradeHistory, setTradeHistory] = useState<HistoryTrade[]>(TRADE_HISTORY);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(BLOG_POSTS);

  const handleLogin = (role: 'user' | 'admin') => {
    setCurrentUser({ role });
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
  };
  
  return (
    <>
      <div className="bg-[#0D1117] relative overflow-x-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')] opacity-5"></div>
        <Header
          currentUser={currentUser}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogout={handleLogout}
        />
        <main>
          <Hero />
          <Ticker />
          <Stats 
            currentUser={currentUser}
            stats={stats}
            setStats={setStats}
          />
          <WhyChooseUs />
          <OutlookWidget />
          <Requirements />
          <Performance 
            currentUser={currentUser}
            tradeHistory={tradeHistory}
            setTradeHistory={setTradeHistory}
          />
          <Pricing />
          <Testimonials />
          <About />
          <Blog 
            currentUser={currentUser}
            blogPosts={blogPosts}
            setBlogPosts={setBlogPosts}
          />
          <Contact />
        </main>
        <Footer />
      </div>

      {isLoginModalOpen && (
        <LoginModal
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      )}
    </>
  );
};

export default App;