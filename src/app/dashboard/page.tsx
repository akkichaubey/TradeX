'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Eye, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function Dashboard() {
  const [watchlist, setWatchlist] = useState([
    { symbol: 'RELIANCE', price: 2650.75, change: 1.2 },
    { symbol: 'TCS', price: 3850.50, change: -0.8 },
    { symbol: 'INFY', price: 1850.25, change: 2.1 },
  ]);
  
  const { clientId, logout } = useAuth();

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <div className="hidden md:flex md:w-64 md:flex-col">
          <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-gray-800">
            <div className="flex items-center flex-shrink-0 px-4">
              <h1 className="text-white text-2xl font-bold">Stock Analysis</h1>
            </div>
            <div className="mt-8 flex-grow flex flex-col">
              <nav className="flex-1 px-4 pb-4 space-y-2">
                <a href="/dashboard" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
                  Dashboard
                </a>
                <a href="/screener" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
                  Stock Screener
                </a>
                <a href="/options" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
                  Options Analysis
                </a>
              </nav>
              <div className="px-4 py-4 border-t border-gray-700">
                <div className="text-gray-400 text-sm mb-2">Logged in as: {clientId}</div>
                <button
                  onClick={logout}
                  className="flex items-center w-full px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col w-0 flex-1 overflow-hidden">
          <main className="flex-1 relative overflow-y-auto focus:outline-none p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
            
            {/* Watchlist Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {watchlist.map((stock) => (
                <div key={stock.symbol} className="bg-white rounded-lg shadow p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{stock.symbol}</h3>
                      <p className="text-2xl font-bold">₹{stock.price.toFixed(2)}</p>
                    </div>
                    <div className={`flex items-center ${
                      stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.change >= 0 ? (
                        <TrendingUp className="h-5 w-5 mr-1" />
                      ) : (
                        <TrendingDown className="h-5 w-5 mr-1" />
                      )}
                      <span>{stock.change >= 0 ? '+' : ''}{stock.change}%</span>
                    </div>
                  </div>
                  <button className="mt-3 flex items-center text-blue-600 text-sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Analysis
                  </button>
                </div>
              ))}
            </div>

            {/* Market Overview */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Market Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">18,250</div>
                  <div className="text-sm text-green-600">Nifty 50</div>
                  <div className="text-green-600">+0.8%</div>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-700">38,500</div>
                  <div className="text-sm text-red-600">Sensex</div>
                  <div className="text-red-600">-0.3%</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">2,450</div>
                  <div className="text-sm text-blue-600">Nifty Bank</div>
                  <div className="text-blue-600">+1.2%</div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}