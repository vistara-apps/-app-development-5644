import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TradingChart from './components/TradingChart';
import Orderbook from './components/Orderbook';
import OrderEntry from './components/OrderEntry';
import PositionTable from './components/PositionTable';
import MarketData from './components/MarketData';

function App() {
  const [selectedMarket, setSelectedMarket] = useState('SOL-PERP');
  const [positions, setPositions] = useState([]);
  const [orders, setOrders] = useState([]);

  const handlePlaceOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: 'filled',
      timestamp: new Date(),
    };
    
    setOrders(prev => [...prev, newOrder]);
    
    // Simulate position creation/update
    if (orderData.type === 'market') {
      const existingPosition = positions.find(p => p.market === selectedMarket);
      if (existingPosition) {
        setPositions(prev => prev.map(p => 
          p.market === selectedMarket 
            ? { ...p, size: p.size + (orderData.side === 'buy' ? orderData.quantity : -orderData.quantity) }
            : p
        ));
      } else {
        setPositions(prev => [...prev, {
          id: Date.now(),
          market: selectedMarket,
          side: orderData.side,
          size: orderData.quantity,
          entryPrice: orderData.price || 92.45,
          markPrice: 92.45,
          pnl: 0,
          leverage: orderData.leverage || 1,
          liquidationPrice: orderData.side === 'buy' ? 85.2 : 99.8,
        }]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Header selectedMarket={selectedMarket} />
      
      <div className="flex">
        <Sidebar 
          selectedMarket={selectedMarket} 
          onMarketSelect={setSelectedMarket} 
        />
        
        <main className="flex-1 p-4 space-y-4">
          {/* Market Data Header */}
          <MarketData market={selectedMarket} />
          
          {/* Main Trading Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-200px)]">
            {/* Chart Section */}
            <div className="lg:col-span-8">
              <TradingChart market={selectedMarket} />
            </div>
            
            {/* Right Panel */}
            <div className="lg:col-span-4 space-y-4">
              <Orderbook market={selectedMarket} />
              <OrderEntry 
                market={selectedMarket} 
                onPlaceOrder={handlePlaceOrder} 
              />
            </div>
          </div>
          
          {/* Position Table */}
          <PositionTable 
            positions={positions} 
            orders={orders}
            onClosePosition={(id) => setPositions(prev => prev.filter(p => p.id !== id))}
          />
        </main>
      </div>
    </div>
  );
}

export default App;