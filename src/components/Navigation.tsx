import React from 'react';
import { MessageCircle, Grid2x2 as Grid, AlertCircle, Phone, Home,  BotMessageSquare } from 'lucide-react';

type Page = 'home' | 'chat' | 'features' | 'diseases' | 'emergency';
// type Page = 'home' | 'chat' ;

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Health Chat', icon: MessageCircle },
    { id: 'features', label: 'Features', icon: Grid },
    { id: 'diseases', label: 'Disease Info', icon: AlertCircle },
    { id: 'emergency', label: 'Emergency', icon: Phone },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-2 rounded-lg">
              <BotMessageSquare className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">SwasthAI</h1>
          </div>
          
          <div className="hidden md:flex space-x-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onNavigate(id as Page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  currentPage === id
                    ? 'bg-blue-100 text-blue-700 shadow-sm'
                    : 'text-gray-600 hover:text-blue-700 hover:bg-blue-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <select
              value={currentPage}
              onChange={(e) => onNavigate(e.target.value as Page)}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              {navItems.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;