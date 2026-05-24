/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Bell, Settings, Plus, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { NotificationItem } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onResetCalculator: () => void;
  onOpenSettings: () => void;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  userEmail?: string;
}

export default function Header({
  activeTab,
  setActiveTab,
  onResetCalculator,
  onOpenSettings,
  notifications,
  setNotifications,
  userEmail = 'hamadinaahmad@gmail.com'
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = React.useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const navItems = [
    { id: 'dashboard', name: 'Dashboard' },
    { id: 'projects', name: 'Projects' },
    { id: 'calculator', name: 'Calculator' },
    { id: 'contact', name: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#ffffff0a] bg-[#0d0d0d]/80 backdrop-blur-md px-6 md:px-12 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => setActiveTab('calculator')}
          className="flex cursor-pointer items-center space-x-2"
          id="hdr-logo-container"
        >
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#ff5656] to-[#ffb780]">
            <Sparkles className="h-4.5 w-4.5 text-black" />
          </div>
          <span 
            className="font-sans text-xl font-bold tracking-tight text-white md:text-2xl"
            id="hdr-logo-text"
          >
            COST<span className="text-[#ffb4a3] font-light">PLANNER</span>
          </span>
        </div>

        {/* NAVIGATION MIDDLE */}
        <nav className="hidden md:flex items-center space-x-8" id="hdr-nav-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`relative px-1 py-1 text-sm font-medium transition-colors cursor-pointer ${
                activeTab === item.id 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.name}
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-4.5 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff5656] to-[#ffb780]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* UTILITIES RIGHT */}
        <div className="flex items-center space-x-4" id="hdr-utils-container">
          
          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-white/5"
            id="btn-trigger-settings"
            title="Adjust Rate Configuration"
          >
            <Settings className="h-5 w-5" />
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-white/5 relative"
              id="btn-trigger-notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-2.5 w-2.5 rounded-full bg-[#ff5656]" />
              )}
            </button>

            {/* Notification Dropdown Drawer */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-white/10 bg-[#1e1d1d] p-4 shadow-2xl z-50">
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                  <h4 className="text-sm font-semibold text-white">Notifications</h4>
                  {unreadCount > 0 && (
                    <button 
                      onClick={handleMarkAllRead}
                      className="text-xs text-[#ffb780] hover:underline cursor-pointer"
                    >
                      Mark read
                    </button>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-gray-500 py-4 text-center">No new updates or alerts.</p>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n.id}
                        className={`p-2 rounded-lg text-xs leading-relaxed transition-colors ${
                          n.read ? 'bg-transparent text-gray-400' : 'bg-white/5 text-gray-200 font-medium'
                        }`}
                      >
                        <div className="font-semibold text-white mb-0.5">{n.title}</div>
                        <div>{n.message}</div>
                        <div className="text-[10px] text-gray-500 mt-1">{n.time}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* New Estimate CTA Button */}
          <button
            onClick={() => {
              onResetCalculator();
              setActiveTab('calculator');
            }}
            className="hidden sm:flex items-center space-x-1 px-4 py-2 text-xs font-semibold tracking-wider uppercase bg-gradient-to-r from-[#ff5656] to-[#ffb780] text-black hover:opacity-90 rounded-lg transition-transform hover:scale-[1.02] cursor-pointer"
            id="btn-header-new-estimate"
          >
            <Plus className="h-4 w-4" />
            <span>New Estimate</span>
          </button>

          {/* Beautiful Avatar */}
          <div 
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 border border-white/20 text-white text-xs font-bold font-mono"
            id="user-profile-avatar"
            title={`Active User: ${userEmail}`}
          >
            {userEmail.charAt(0).toUpperCase()}
          </div>

        </div>
      </div>
    </header>
  );
}
