import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

const PositionTable = ({ positions, orders, onClosePosition }) => {
  const [activeTab, setActiveTab] = useState('positions');

  const calculatePnL = (position) => {
    const priceDiff = position.markPrice - position.entryPrice;
    const pnl = position.side === 'buy' 
      ? priceDiff * position.size 
      : -priceDiff * position.size;
    return pnl;
  };

  const calculatePnLPercent = (position) => {
    const pnl = calculatePnL(position);
    const initialValue = position.entryPrice * position.size / position.leverage;
    return (pnl / initialValue) * 100;
  };

  return (
    <div className="card">
      {/* Tabs */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8 px-4">
          <button
            onClick={() => setActiveTab('positions')}
            className={`py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'positions'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Positions ({positions.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Open Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'history'
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Order History
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'positions' && (
          <div>
            {positions.length === 0 ? (
              <div className="text-center py-8 text-text-secondary">
                No open positions
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-text-secondary border-b border-gray-700">
                      <th className="text-left py-2">Market</th>
                      <th className="text-left py-2">Side</th>
                      <th className="text-right py-2">Size</th>
                      <th className="text-right py-2">Entry Price</th>
                      <th className="text-right py-2">Mark Price</th>
                      <th className="text-right py-2">PnL</th>
                      <th className="text-right py-2">Leverage</th>
                      <th className="text-right py-2">Liq. Price</th>
                      <th className="text-center py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {positions.map((position) => {
                      const pnl = calculatePnL(position);
                      const pnlPercent = calculatePnLPercent(position);
                      const isProfitable = pnl > 0;

                      return (
                        <tr key={position.id} className="border-b border-gray-800">
                          <td className="py-3 font-medium text-text-primary">
                            {position.market}
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              position.side === 'buy' 
                                ? 'bg-green/20 text-green' 
                                : 'bg-red/20 text-red'
                            }`}>
                              {position.side === 'buy' ? 'Long' : 'Short'}
                            </span>
                          </td>
                          <td className="py-3 text-right text-text-primary">
                            {position.size}
                          </td>
                          <td className="py-3 text-right text-text-primary">
                            ${position.entryPrice.toFixed(2)}
                          </td>
                          <td className="py-3 text-right text-text-primary">
                            ${position.markPrice.toFixed(2)}
                          </td>
                          <td className={`py-3 text-right font-medium ${
                            isProfitable ? 'text-green' : 'text-red'
                          }`}>
                            ${pnl.toFixed(2)} ({pnlPercent.toFixed(2)}%)
                          </td>
                          <td className="py-3 text-right text-text-primary">
                            {position.leverage}x
                          </td>
                          <td className="py-3 text-right text-red">
                            ${position.liquidationPrice.toFixed(2)}
                          </td>
                          <td className="py-3 text-center">
                            <button
                              onClick={() => onClosePosition(position.id)}
                              className="p-1 hover:bg-red/20 rounded transition-colors"
                              title="Close Position"
                            >
                              <X size={16} className="text-red" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div className="text-center py-8 text-text-secondary">
                No open orders
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-text-secondary border-b border-gray-700">
                      <th className="text-left py-2">Market</th>
                      <th className="text-left py-2">Type</th>
                      <th className="text-left py-2">Side</th>
                      <th className="text-right py-2">Quantity</th>
                      <th className="text-right py-2">Price</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Time</th>
                      <th className="text-center py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-800">
                        <td className="py-3 font-medium text-text-primary">
                          {order.market}
                        </td>
                        <td className="py-3 text-text-primary capitalize">
                          {order.type}
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            order.side === 'buy' 
                              ? 'bg-green/20 text-green' 
                              : 'bg-red/20 text-red'
                          }`}>
                            {order.side === 'buy' ? 'Long' : 'Short'}
                          </span>
                        </td>
                        <td className="py-3 text-right text-text-primary">
                          {order.quantity}
                        </td>
                        <td className="py-3 text-right text-text-primary">
                          {order.price ? `$${order.price.toFixed(2)}` : 'Market'}
                        </td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            order.status === 'filled' 
                              ? 'bg-green/20 text-green' 
                              : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 text-text-secondary">
                          {order.timestamp.toLocaleTimeString()}
                        </td>
                        <td className="py-3 text-center">
                          <button className="p-1 hover:bg-bg rounded transition-colors">
                            <ExternalLink size={16} className="text-text-secondary" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="text-center py-8 text-text-secondary">
            Order history will be displayed here
          </div>
        )}
      </div>
    </div>
  );
};

export default PositionTable;