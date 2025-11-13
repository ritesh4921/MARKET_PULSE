import React from 'react';
import type { Plan, TickerTrade, HistoryTrade, Testimonial, BlogPost, MarketType } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Performance', href: '#performance' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'About', href: '#about' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

export const UPI_ID = '9321873163@axl';

export const PRICING_PLANS: Plan[] = [
  {
    name: 'Trial Plan',
    duration: '10 Days',
    price: { amount: 100, currency: 'INR' },
    features: [
      'Premium Channel Access',
      'Direct Support',
      'Signals with Stop Loss',
      'Basic Consultation',
    ],
    isPopular: false,
  },
  {
    name: 'Pro Plan',
    duration: '3 Months',
    price: { amount: 1000, currency: 'INR' },
    features: [
      'All Trial Features',
      'Priority Support',
      'Weekly Performance Review',
      'Access to Webinars',
    ],
    isPopular: true,
  },
  {
    name: 'VIP Plan',
    duration: '1 Year',
    price: { amount: 2500, currency: 'INR' },
    features: [
      'All Pro Plan Features',
      'Direct Call Support',
      'Personal Account Manager',
      'Custom Strategy Consultation',
    ],
    isPopular: false,
  },
];


export const TRADE_TICKER_DATA: TickerTrade[] = [
  { pair: 'BANKNIFTY', result: 'PROFIT', pnl: 12700, marketType: 'index' },
  { pair: 'XAUUSD', result: 'PROFIT', pnl: 8500, marketType: 'metal' },
  { pair: 'BTC/USDT', result: 'PROFIT', pnl: 25000, marketType: 'crypto' },
  { pair: 'NIFTY', result: 'PROFIT', pnl: 7850, marketType: 'index' },
  { pair: 'EUR/USD', result: 'PROFIT', pnl: 4500, marketType: 'forex' },
];

export const PERFORMANCE_DATA = [
  { week: 'Week 1', pnl: 45000 },
  { week: 'Week 2', pnl: 52000 },
  { week: 'Week 3', pnl: 38000 },
  { week: 'Week 4', pnl: 61000 },
];

export const TRADE_HISTORY: HistoryTrade[] = [
    { time: '10:15 AM', pair: 'BANKNIFTY 48500CE', action: 'BUY', result: 'Target Hit', pnl: '+120 Pts', marketType: 'index' },
    { time: '11:05 AM', pair: 'XAUUSD', action: 'SELL', result: 'Target Hit', pnl: '+₹8,500', marketType: 'metal' },
    { time: '01:30 PM', pair: 'NIFTY 22400PE', action: 'BUY', result: 'Stop Loss', pnl: '-40 Pts', marketType: 'index' },
    { time: '02:45 PM', pair: 'BTC/USDT', action: 'BUY', result: 'Target Hit', pnl: '+₹25,000', marketType: 'crypto' },
];

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Ravi Kumar', location: 'Bangalore, IN', text: "MarketPulse has transformed my trading. The signals are incredibly accurate, and the support is top-notch. My portfolio has grown by 40% in 3 months!", image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&h=200&fit=crop' },
  { name: 'Sarah Chen', location: 'Singapore', text: "As a forex trader, the XAUUSD signals are a game-changer. The VIP plan's mentorship helped me refine my strategy. Highly recommended!", image: 'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?q=80&w=200&h=200&fit=crop' },
  { name: 'Mike Johnson', location: 'New York, USA', text: "I was skeptical at first, but the performance speaks for itself. Consistent profits and a great community. The crypto signals are pure gold.", image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=200&h=200&fit=crop' },
];

export const BLOG_POSTS: BlogPost[] = [
  { title: 'Understanding Option Greeks: Delta, Gamma & Vega', category: 'Options Trading', excerpt: 'Dive deep into the essential option greeks that every derivative trader needs to master for better risk management.', imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600&h=400&fit=crop' },
  { title: 'Top 5 Candlestick Patterns for Day Trading', category: 'Technical Analysis', excerpt: 'Learn to identify powerful patterns like Doji, Hammer, and Engulfing for improved entry and exit points.', imageUrl: 'https://images.unsplash.com/photo-1550536755-73e4a282babc?q=80&w=600&h=400&fit=crop' },
  { title: 'Building a Disciplined Trading Mindset', category: 'Psychology', excerpt: 'Explore key techniques to overcome emotional trading and build the discipline required for long-term success.', imageUrl: 'https://images.unsplash.com/photo-1640286518413-395710f60749?q=80&w=600&h=400&fit=crop' },
];

export const InrIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25H9m6 3H9m3 6.75h3.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H9.75V5.25c0-.621-.504-1.125-1.125-1.125H6.375c-.621 0-1.125.504-1.125 1.125v13.5c0 .621.504 1.125 1.125 1.125h1.125c.621 0 1.125-.504 1.125-1.125v-1.5z" />
  </svg>
);
export const GoldIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 1 0 0 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
  </svg>
);
export const ForexIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5h.01M8.25 12h.01M8.25 16.5h.01m4.125 0h.01M12.375 12h.01M12.375 7.5h.01M16.5 16.5h.01M16.5 12h.01M16.5 7.5h.01M4.5 21V3m0 18h15M4.5 3h15" />
  </svg>
);
export const CryptoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-6h6m-6 4.5V7.5a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-1.5a2.25 2.25 0 0 1-2.25-2.25Z" />
  </svg>
);

export const getMarketIcon = (marketType: MarketType, className: string = "w-5 h-5") => {
    switch (marketType) {
        case 'index':
            return <InrIcon className={`${className} text-sky-400`} />;
        case 'metal':
            return <GoldIcon className={`${className} text-yellow-400`} />;
        case 'crypto':
            return <CryptoIcon className={`${className} text-orange-400`} />;
        case 'forex':
            return <ForexIcon className={`${className} text-blue-400`} />;
        default:
            return null;
    }
};


export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Zm0 13.036h.008v.016h-.008v-.016Z" />
    </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const ZapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
);

export const TargetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2m-14 0H3" />
    </svg>
);

export const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0-18 0 9 9 0 0 0 18 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a15.833 15.833 0 0 0 4.125-9.375c0-4.076-2.062-7.5-4.125-7.5S7.875 7.549 7.875 11.625A15.833 15.833 0 0 0 12 21Z" />
    </svg>
);

export const AcademicCapIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.627 48.627 0 0 1 12 20.904a48.627 48.627 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
  </svg>
);


export const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
);

export const TelegramIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.58c-.21.96-.74 1.2-1.5.78L12.07 16.2l-1.99 1.93c-.23.23-.42.42-.83.42z"></path></svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.38 1.25 4.81L2 22l5.3-1.38c1.37.71 2.93 1.12 4.55 1.12h.1c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zm3.12 11.45c-.17.28-.62.45-1.09.52-.41.06-.83.08-1.25-.04-.53-.15-1.02-.36-1.42-.64-.59-.41-1.07-.93-1.46-1.52-.39-.59-.58-1.24-.58-1.88 0-.04 0-.08.02-.12.18-.58.7-1.02.83-1.05.18-.03.38-.03.52 0 .13.03.29.13.39.29.1.18.15.38.21.57.06.18.06.38.02.57-.06.26-.11.45-.18.57-.08.13-.18.25-.09.39.2.29.45.54.74.74.33.22.68.32.93.42.2.06.33.04.46-.09.15-.15.35-.41.49-.62.13-.2.26-.23.42-.15.15.08.97.45 1.13.53s.23.09.28.15c.04.06.04.35-.02.62z"></path></svg>
);

export const EmailIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
);

export const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-4.682A3.375 3.375 0 0 1 9 12.503a3.375 3.375 0 0 1 2.91-3.456C14.64 8.78 16.5 9.88 16.5 11.5c0 .98-.45 1.833-1.154 2.392" />
  </svg>
);

export const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9v3m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25a2.25 2.25 0 0 0-2.25 2.25m15-3.001a1.5 1.5 0 0 0-3 0m3 0a1.5 1.5 0 0 0-3 0" />
    </svg>
);

export const DevicePhoneMobileIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18h3" />
    </svg>
);

export const AdminIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527c.46-.329 1.025-.236 1.373.184l.782.883c.348.39.333.957-.033 1.32l-.583.55c-.343.324-.474.79-.407 1.22l.142.894c.09.542.56.94 1.11.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527c.46-.329 1.025-.236 1.373.184l.782.883c.348.39.333.957-.033 1.32l-.583.55c-.343.324-.474.79-.407 1.22l.142.894c.09.542.56.94 1.11.94h-1.093c-.55 0-1.02-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.78-.93-.398-.164-.855-.142-1.205.108l-.737.527c-.46.329-1.025.236-1.373-.184l-.782-.883c-.348-.39-.333-.957.033-1.32l.583-.55c.343-.324.474-.79.407-1.22l-.142-.894c-.09-.542-.56-.94-1.11-.94h-1.093c-.55 0-1.02-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.78-.93-.398-.164-.855-.142-1.205.108l-.737.527c-.46.329-1.025.236-1.373-.184l-.782-.883c-.348-.39-.333-.957.033-1.32l.583-.55c.343-.324.474-.79.407-1.22l-.142-.894c-.09-.542-.56-.94-1.11-.94z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
    </svg>
);

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);