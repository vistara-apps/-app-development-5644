import React from 'react';

const Orderbook = ({ market }) => {
  // Mock orderbook data
  const asks = [
    { price: 92.52, size: 150.2, total: 150.2 },
    { price: 92.51, size: 245.8, total: 396.0 },
    { price: 92.50, size: 89.3, total: 485.3 },
    { price: 92.49, size: 67.1, total: 552.4 },
    { price: 92.48, size: 123.7, total: 676.1 },
  ];

  const bids = [
    { price: 92.47, size: 98.4, total: 98.4 },
    { price: 92.46, size: 156.9, total: 255.3 },
    { price: 92.45, size: 203.5, total: 458.8 },
    { price: 92.44, size: 87.2, total: 546.0 },
    { price: 92.43, size: 134.6, total: 680.6 },
  ];

  const spread = asks[asks.length - 1].price - bids[0].price;
  const spreadPercent = (spread / bids[0].price) * 100;

  return (
    <div className="card h-fit">
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold text-text-primary">Order Book</h3>
      </div>
      
      <div className="p-4">
        {/* Headers */}
        <div className="grid grid-cols-3 gap-4 text-xs text-text-secondary mb-2">
          <span>Price</span>
          <span className="text-right">Size</span>
          <span className="text-right">Total</span>
        </div>

        {/* Asks (Sells) */}
        <div className="space-y-1 mb-3">
          {asks.slice().reverse().map((ask, index) => (
            <div 
              key={`ask-${index}`} 
              className="grid grid-cols-3 gap-4 text-xs py-1 hover:bg-red/10 cursor-pointer relative"
            >
              <div 
                className="absolute right-0 top-0 bottom-0 bg-red/20"
                style={{ width: `${(ask.total / 1000) * 100}%` }}
              />
              <span className="text-red relative z-10">{ask.price.toFixed(2)}</span>
              <span className="text-right text-text-primary relative z-10">{ask.size}</span>
              <span className="text-right text-text-secondary relative z-10">{ask.total}</span>
            </div>
          ))}
        </div>

        {/* Spread */}
        <div className="py-2 text-center border-y border-gray-700 mb-3">
          <div className="text-xs text-text-secondary">Spread</div>
          <div className="text-sm font-semibold text-text-primary">
            {spread.toFixed(2)} ({spreadPercent.toFixed(3)}%)
          </div>
        </div>

        {/* Bids (Buys) */}
        <div className="space-y-1">
          {bids.map((bid, index) => (
            <div 
              key={`bid-${index}`} 
              className="grid grid-cols-3 gap-4 text-xs py-1 hover:bg-green/10 cursor-pointer relative"
            >
              <div 
                className="absolute right-0 top-0 bottom-0 bg-green/20"
                style={{ width: `${(bid.total / 1000) * 100}%` }}
              />
              <span className="text-green relative z-10">{bid.price.toFixed(2)}</span>
              <span className="text-right text-text-primary relative z-10">{bid.size}</span>
              <span className="text-right text-text-secondary relative z-10">{bid.total}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orderbook;