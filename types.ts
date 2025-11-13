export type MarketType = 'index' | 'metal' | 'crypto' | 'forex';

export interface Plan {
  name: string;
  duration: string;
  price: {
    amount: number;
    currency: 'INR';
  };
  features: string[];
  isPopular: boolean;
}

export interface TickerTrade {
  pair: string;
  result: string;
  pnl: number;
  marketType: MarketType;
}

export interface HistoryTrade {
    time: string;
    pair: string;
    action: 'BUY' | 'SELL';
    result: string;
    pnl: string;
    marketType: MarketType;
}


export interface Testimonial {
  name: string;
  location: string;
  text: string;
  image: string;
}

export interface BlogPost {
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}
