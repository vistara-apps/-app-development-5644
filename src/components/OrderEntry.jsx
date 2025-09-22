import React, { useState } from 'react';
import { Slider } from './ui/Slider';

const OrderEntry = ({ market, onPlaceOrder }) => {
  const [orderType, setOrderType] = useState('market');
  const [side, setSide] = useState('buy');
  const [price, setPrice] = useState('92.45');
  const [quantity, setQuantity] = useState('');
  const [leverage, setLeverage] = useState(10);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!quantity) {
      alert('Please enter a quantity');
      return;
    }

    const orderData = {
      type: orderType,
      side,
      price: orderType === 'market' ? null : parseFloat(price),
      quantity: parseFloat(quantity),
      leverage,
      market,
    };

    onPlaceOrder(orderData);
    
    // Reset form
    setQuantity('');
    alert(`${side.toUpperCase()} order placed successfully!`);
  };

  const maxQuantity = 1000; // Mock max based on buying power
  const notionalValue = quantity ? parseFloat(quantity) * parseFloat(price) : 0;
  const marginRequired = notionalValue / leverage;

  return (
    <div className="card">
      <div className="p-4 border-b border-gray-700">
        <div className="flex space-x-1">
          <button
            onClick={() => setSide('buy')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              side === 'buy' 
                ? 'bg-green text-white' 
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Long
          </button>
          <button
            onClick={() => setSide('sell')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              side === 'sell' 
                ? 'bg-red text-white' 
                : 'text-text-secondary hover:text-text-primary hover:bg-bg'
            }`}
          >
            Short
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Order Type */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">Order Type</label>
          <div className="flex space-x-1">
            <button
              type="button"
              onClick={() => setOrderType('market')}
              className={`flex-1 py-2 px-3 rounded-md text-sm transition-colors ${
                orderType === 'market' 
                  ? 'bg-primary text-white' 
                  : 'bg-bg text-text-secondary hover:text-text-primary'
              }`}
            >
              Market
            </button>
            <button
              type="button"
              onClick={() => setOrderType('limit')}
              className={`flex-1 py-2 px-3 rounded-md text-sm transition-colors ${
                orderType === 'limit' 
                  ? 'bg-primary text-white' 
                  : 'bg-bg text-text-secondary hover:text-text-primary'
              }`}
            >
              Limit
            </button>
          </div>
        </div>

        {/* Price */}
        {orderType === 'limit' && (
          <div>
            <label className="block text-sm text-text-secondary mb-2">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="input-field w-full"
              placeholder="0.00"
              step="0.01"
            />
          </div>
        )}

        {/* Quantity */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="input-field w-full"
            placeholder="0.00"
            step="0.01"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>Max: {maxQuantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(maxQuantity.toString())}
              className="text-accent hover:text-blue-400"
            >
              Max
            </button>
          </div>
        </div>

        {/* Leverage */}
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            Leverage: {leverage}x
          </label>
          <Slider
            value={[leverage]}
            onValueChange={(value) => setLeverage(value[0])}
            max={100}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>1x</span>
            <span>100x</span>
          </div>
        </div>

        {/* Order Summary */}
        {quantity && (
          <div className="bg-bg rounded-lg p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Notional Value:</span>
              <span className="text-text-primary">${notionalValue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Margin Required:</span>
              <span className="text-text-primary">${marginRequired.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Trading Fee:</span>
              <span className="text-text-primary">${(notionalValue * 0.001).toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-semibold transition-colors ${
            side === 'buy'
              ? 'btn-success'
              : 'btn-danger'
          }`}
        >
          {side === 'buy' ? 'Long' : 'Short'} {market}
        </button>
      </form>
    </div>
  );
};

export default OrderEntry;