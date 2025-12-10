import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ChatBot from './pages/ChatBot';
import FeaturesPage from './pages/FeaturesPage';
import DiseaseAwareness from './pages/DiseaseAwareness';
import EmergencyContacts from './pages/EmergencyContacts';

type Page = 'home' | 'chat' | 'features' | 'diseases' | 'emergency';
// type Page = 'home' | 'chat' ;

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'chat':
        return <ChatBot />;
      case 'features':
        return <FeaturesPage />;
      case 'diseases':
        return <DiseaseAwareness />;
      case 'emergency':
        return <EmergencyContacts />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="transition-all duration-300 ease-in-out">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;