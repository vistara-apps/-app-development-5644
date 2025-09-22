import React from 'react';
import { TrendingUp, BarChart3, Wallet, History, Settings } from 'lucide-react';

const Sidebar = ({ selectedMarket, onMarketSelect }) => {
  const markets = [
    { symbol: 'SOL-PERP', price: 92.45, change: '+2.34%', volume: '1.2M' },
    { symbol: 'BTC-PERP', price: 43245.67, change: '+1.82%', volume: '8.4M' },
    { symbol: 'ETH-PERP', price: 2345.23, change: '-0.45%', volume: '4.1M' },
    { symbol: 'AVAX-PERP', price: 34.56, change: '+3.21%', volume: '890K' },
    { symbol: 'MATIC-PERP', price: 0.89, change: '+1.05%', volume: '2.3M' },
  ];

  const menuItems = [
    { icon: TrendingUp, label: 'Markets', active: true },
    { icon: BarChart3, label: 'Portfolio', active: false },
    { icon: Wallet, label: 'Wallet', active: false },
    { icon: History, label: 'History', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <aside className="w-64 bg-surface border-r border-gray-700 h-[calc(100vh-73px)]">
      {/* Navigation Menu */}
      <div className="p-4 border-b border-gray-700">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                item.active 
                  ? 'bg-primary text-white' 
                  : 'text-text-secondary hover:bg-bg hover:text-text-primary'
              }`}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Markets List */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-text-secondary mb-3">PERPETUAL MARKETS</h3>
        <div className="space-y-1">
          {markets.map((market) => (
            <button
              key={market.symbol}
              onClick={() => onMarketSelect(market.symbol)}
              className={`w-full p-3 rounded-lg transition-all hover:bg-bg ${
                selectedMarket === market.symbol ? 'bg-bg border border-primary' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-text-primary">{market.symbol}</span>
                <span className={`text-xs ${
                  market.change.startsWith('+') ? 'text-green' : 'text-red'
                }`}>
                  {market.change}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-text-primary">
                  ${market.price.toLocaleString()}
                </span>
                <span className="text-xs text-text-secondary">{market.volume}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;