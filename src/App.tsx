import React, { useState, useEffect } from 'react';
import { Search, Upload, Calendar, Activity, MessageCircle, FileText, Clock, TrendingUp, Target, Book, AlertCircle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import FileManager from './components/FileManager';
import CalendarView from './components/CalendarView';
import ActivityTracker from './components/ActivityTracker';
import ChatBot from './components/ChatBot';
import SearchBar from './components/SearchBar';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [user] = useState({
    name: 'Adhyan kandhari',
    avatar: '/adhyan.jpg',
    streak: 12,
    totalTasks: 847,
    completedToday: 8
  });

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity, shortcut: '⌘D' },
    { id: 'files', label: 'Files', icon: FileText, shortcut: '⌘F' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, shortcut: '⌘C' },
    { id: 'activity', label: 'Activity', icon: TrendingUp, shortcut: '⌘A' }
  ];

  useEffect(() => {
    const handleKeyPress = (e: { metaKey: any; ctrlKey: any; key: any; preventDefault: () => void; }) => {
      if (e.metaKey || e.ctrlKey) {
        switch (e.key) {
          case 'd':
            e.preventDefault();
            setActiveView('dashboard');
            break;
          case 'f':
            e.preventDefault();
            setActiveView('files');
            break;
          case 'c':
            e.preventDefault();
            setActiveView('calendar');
            break;
          case 'a':
            e.preventDefault();
            setActiveView('activity');
            break;
          case 'k':
            e.preventDefault();
            document.getElementById('search')?.focus();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard user={user} onViewChange={setActiveView} />;
      case 'files':
        return <FileManager searchQuery={searchQuery} />;
      case 'calendar':
        return <CalendarView />;
      case 'activity':
        return <ActivityTracker user={user} />;
      default:
        return <Dashboard user={user} onViewChange={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Book className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-semibold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  StudyFlow
                </h1>
              </div>
              
              <nav className="hidden lg:flex space-x-1">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      activeView === item.id
                        ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400 ml-2">{item.shortcut}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <SearchBar 
                value={searchQuery} 
                onChange={setSearchQuery} 
                onViewChange={setActiveView}
              />
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.streak} day streak 🔥</p>
                </div>
                <img 
                  src={user.avatar} 
                  alt="Profile"
                  className="w-10 h-10 rounded-full ring-2 ring-white shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderActiveView()}
      </main>

      {/* ChatBot Toggle */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50 hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* ChatBot Panel */}
      <ChatBot 
        isOpen={chatOpen} 
        onClose={() => setChatOpen(false)}
        user={user}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-4 py-2 z-40">
        <div className="flex justify-around">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                activeView === item.id
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;