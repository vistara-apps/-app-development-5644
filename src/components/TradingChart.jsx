import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { BarChart3, TrendingUp, Maximize2 } from 'lucide-react';

const TradingChart = ({ market }) => {
  // Mock chart data
  const chartData = [
    { time: '00:00', price: 89.5 },
    { time: '04:00', price: 91.2 },
    { time: '08:00', price: 88.8 },
    { time: '12:00', price: 92.1 },
    { time: '16:00', price: 91.7 },
    { time: '20:00', price: 92.45 },
  ];

  const timeframes = ['1m', '5m', '15m', '1h', '4h', '1d', '1w'];
  const indicators = ['MA', 'EMA', 'BB', 'RSI', 'MACD'];

  return (
    <div className="card h-full">
      {/* Chart Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-4">
          <h3 className="text-lg font-semibold text-text-primary">{market} Chart</h3>
          <div className="flex items-center space-x-2">
            {timeframes.map((tf) => (
              <button
                key={tf}
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  tf === '1h' 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-bg rounded-lg transition-colors">
            <BarChart3 size={18} className="text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-bg rounded-lg transition-colors">
            <TrendingUp size={18} className="text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-bg rounded-lg transition-colors">
            <Maximize2 size={18} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="p-4 h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3a3a3', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#a3a3a3', fontSize: 12 }}
              domain={['dataMin - 1', 'dataMax + 1']}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(215, 25%, 15%)',
                border: '1px solid hsl(215, 25%, 25%)',
                borderRadius: '8px',
                color: 'hsl(0, 0%, 95%)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(180, 70%, 45%)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Controls */}
      <div className="px-4 pb-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-text-secondary">Indicators:</span>
          {indicators.map((indicator) => (
            <button
              key={indicator}
              className="px-2 py-1 text-xs text-text-secondary hover:text-text-primary hover:bg-bg rounded transition-colors"
            >
              {indicator}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TradingChart;