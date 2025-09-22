import React from 'react';
import { TrendingUp, TrendingDown, Volume2, Clock } from 'lucide-react';

const MarketData = ({ market }) => {
  const marketInfo = {
    'SOL-PERP': {
      price: 92.45,
      change: 2.34,
      changePercent: 2.53,
      high24h: 94.82,
      low24h: 89.12,
      volume24h: 1200000,
      fundingRate: 0.0125,
      openInterest: 45600000,
    }
  };

  const data = marketInfo[market] || marketInfo['SOL-PERP'];
  const isPositive = data.change > 0;

  return (
    <div className="card p-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {/* Price */}
        <div className="col-span-2">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-text-primary">
              ${data.price.toLocaleString()}
            </h2>
            <div className={`flex items-center space-x-1 ${isPositive ? 'text-green' : 'text-red'}`}>
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="text-sm font-medium">
                +${data.change.toFixed(2)} ({data.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
          <p className="text-text-secondary text-sm mt-1">{market}</p>
        </div>

        {/* 24h High */}
        <div>
          <p className="text-text-secondary text-xs mb-1">24h High</p>
          <p className="text-text-primary font-semibold">${data.high24h}</p>
        </div>

        {/* 24h Low */}
        <div>
          <p className="text-text-secondary text-xs mb-1">24h Low</p>
          <p className="text-text-primary font-semibold">${data.low24h}</p>
        </div>

        {/* Volume */}
        <div>
          <p className="text-text-secondary text-xs mb-1 flex items-center space-x-1">
            <Volume2 size={12} />
            <span>Volume (24h)</span>
          </p>
          <p className="text-text-primary font-semibold">
            ${(data.volume24h / 1000000).toFixed(1)}M
          </p>
        </div>

        {/* Funding Rate */}
        <div>
          <p className="text-text-secondary text-xs mb-1 flex items-center space-x-1">
            <Clock size={12} />
            <span>Funding Rate</span>
          </p>
          <p className="text-green font-semibold">{(data.fundingRate * 100).toFixed(3)}%</p>
        </div>

        {/* Open Interest */}
        <div>
          <p className="text-text-secondary text-xs mb-1">Open Interest</p>
          <p className="text-text-primary font-semibold">
            ${(data.openInterest / 1000000).toFixed(1)}M
          </p>
        </div>

        {/* Next Funding */}
        <div>
          <p className="text-text-secondary text-xs mb-1">Next Funding</p>
          <p className="text-accent font-semibold">02:34:12</p>
        </div>
      </div>
    </div>
  );
};

export default MarketData;