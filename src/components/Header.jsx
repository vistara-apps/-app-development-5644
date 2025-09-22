import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Settings, Bell, User } from 'lucide-react';

const Header = ({ selectedMarket }) => {
  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SP</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary">SolPerps</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-4 text-sm">
            <span className="text-text-secondary">Trading:</span>
            <span className="text-accent font-semibold">{selectedMarket}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-bg rounded-lg transition-colors">
            <Bell size={20} className="text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-bg rounded-lg transition-colors">
            <Settings size={20} className="text-text-secondary" />
          </button>
          <WalletMultiButton className="!bg-primary hover:!bg-blue-600 !text-white !rounded-lg !transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;