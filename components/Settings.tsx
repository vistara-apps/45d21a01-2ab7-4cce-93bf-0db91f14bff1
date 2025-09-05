'use client';

import { useState } from 'react';
import { 
  Search, 
  ChevronRight, 
  Shield, 
  History, 
  Bell, 
  Moon,
  User,
  HelpCircle,
  LogOut
} from 'lucide-react';

export function Settings() {
  const [searchQuery, setSearchQuery] = useState('');

  const settingsGroups = [
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: <Shield className="w-5 h-5" />,
          label: 'Privacy Controls',
          description: 'Manage your data privacy settings',
          hasChevron: true
        },
        {
          icon: <History className="w-5 h-5" />,
          label: 'History Log',
          description: 'View and manage your dream history',
          hasChevron: true
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: <Bell className="w-5 h-5" />,
          label: 'Notifications',
          description: 'Dream reminders and insights',
          hasChevron: true
        },
        {
          icon: <Moon className="w-5 h-5" />,
          label: 'Sleep Schedule',
          description: 'Optimize dream recording times',
          hasChevron: true
        }
      ]
    },
    {
      title: 'Account',
      items: [
        {
          icon: <User className="w-5 h-5" />,
          label: 'Profile',
          description: 'Manage your account settings',
          hasChevron: true
        },
        {
          icon: <HelpCircle className="w-5 h-5" />,
          label: 'Help & Support',
          description: 'Get help and contact support',
          hasChevron: true
        },
        {
          icon: <LogOut className="w-5 h-5" />,
          label: 'Sign Out',
          description: 'Sign out of your account',
          hasChevron: false
        }
      ]
    }
  ];

  const filteredGroups = settingsGroups.map(group => ({
    ...group,
    items: group.items.filter(item =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Settings</h2>
        <p className="text-text-secondary">Customize your Dream Weaver experience</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search settings..."
          className="input-field w-full pl-10"
        />
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {filteredGroups.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
              {group.title}
            </h3>
            
            <div className="glass-card divide-y divide-gray-700/50">
              {group.items.map((item, index) => (
                <button
                  key={index}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface/50 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-accent">
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <div className="text-text-primary font-medium">
                        {item.label}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {item.description}
                      </div>
                    </div>
                  </div>
                  
                  {item.hasChevron && (
                    <ChevronRight className="w-4 h-4 text-text-secondary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* App Info */}
      <div className="glass-card p-4 text-center">
        <div className="text-text-secondary text-sm space-y-1">
          <div>Dream Weaver v1.0.0</div>
          <div>Built with privacy in mind</div>
        </div>
      </div>
    </div>
  );
}
