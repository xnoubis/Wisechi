import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CharterViewer from './components/CharterViewer';
import ChatWidget from './components/ChatWidget';
import { CHARTER_SECTIONS } from './constants';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>("preamble");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Handle Hash Navigation on Load
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash) {
      setActiveSection(hash);
      const element = document.getElementById(hash);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky headers if we had them, or just breathing room
      const yOffset = -50; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 flex flex-col lg:flex-row">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full z-30 bg-white/90 backdrop-blur border-b border-stone-200 px-4 py-3 flex items-center justify-between">
        <span className="font-display font-bold text-lg text-sage-800">Wise Child</span>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-stone-600">
          <Menu />
        </button>
      </div>

      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-80 transition-all duration-300">
        <CharterViewer 
          sections={CHARTER_SECTIONS}
          onSectionVisible={setActiveSection}
        />
      </main>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default App;
