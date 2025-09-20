import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Users, 
  Calendar, 
  MessageCircle, 
  DollarSign, 
  Menu,
  X,
  Home
} from 'lucide-react';
import { Button } from './ui/Button';

export const AppShell = ({ children, activeTab, onTabChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'members', name: 'Members', icon: Users },
    { id: 'events', name: 'Events', icon: Calendar },
    { id: 'communication', name: 'Communication', icon: MessageCircle },
    { id: 'fundraising', name: 'Fundraising', icon: DollarSign },
  ];
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-lg transform transition-transform duration-200 md:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:static md:inset-auto md:h-auto md:shadow-none`}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-primary">KlubConnect+</h1>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <nav className="mt-6 px-3">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Main content */}
      <div className="md:pl-64">
        {/* Top header */}
        <header className="bg-surface border-b border-gray-200 h-16 flex items-center justify-between px-4 md:px-6">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </Button>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <span className="text-sm text-textSecondary">Praha Nohejbal Club</span>
            </div>
            <ConnectButton />
          </div>
        </header>
        
        {/* Page content */}
        <main className="p-4 md:p-6 max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
};