import React, { useState, useEffect, useRef } from 'react';
import { Search, FileText, Calendar, Activity, Clock, X } from 'lucide-react';

const SearchBar = ({ value, onChange, onViewChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef(null);
  const searchRef = useRef(null);

  // Sample data for search
  const searchData = [
    // Files
    { id: 1, type: 'file', title: 'Machine Learning Notes.pdf', subject: 'Computer Science', category: 'Document' },
    { id: 2, type: 'file', title: 'Chemistry Lab Data.xlsx', subject: 'Chemistry', category: 'Spreadsheet' },
    { id: 3, type: 'file', title: 'Literature Review Draft.docx', subject: 'Literature', category: 'Document' },
    { id: 4, type: 'file', title: 'Project Presentation.pptx', subject: 'Business', category: 'Presentation' },
    
    // Calendar events
    { id: 5, type: 'event', title: 'ML Assignment Due', subject: 'Computer Science', category: 'Deadline', date: '2025-01-15' },
    { id: 6, type: 'event', title: 'Chemistry Lab Session', subject: 'Chemistry', category: 'Class', date: '2025-01-16' },
    { id: 7, type: 'event', title: 'Literature Meeting', subject: 'Literature', category: 'Meeting', date: '2025-01-18' },
    
    // Activities
    { id: 8, type: 'activity', title: 'Complete ML Assignment', subject: 'Computer Science', category: 'Study' },
    { id: 9, type: 'activity', title: 'Review Chemistry Notes', subject: 'Chemistry', category: 'Study' },
    { id: 10, type: 'activity', title: 'Research Paper Writing', subject: 'Literature', category: 'Research' }
  ];

  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsExpanded(true);
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setIsExpanded(false);
        setShowResults(false);
        onChange('');
      }
    };

    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onChange]);

  useEffect(() => {
    if (value) {
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.subject.toLowerCase().includes(value.toLowerCase()) ||
        item.category.toLowerCase().includes(value.toLowerCase())
      );
      setSearchResults(filtered.slice(0, 8)); // Limit to 8 results
      setShowResults(filtered.length > 0);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [value]);

  const getItemIcon = (type) => {
    switch (type) {
      case 'file':
        return <FileText className="w-4 h-4 text-blue-500" />;
      case 'event':
        return <Calendar className="w-4 h-4 text-purple-500" />;
      case 'activity':
        return <Activity className="w-4 h-4 text-emerald-500" />;
      default:
        return <Search className="w-4 h-4 text-slate-400" />;
    }
  };

  const getItemTypeLabel = (type) => {
    switch (type) {
      case 'file': return 'File';
      case 'event': return 'Event';
      case 'activity': return 'Activity';
      default: return '';
    }
  };

  const handleItemClick = (item) => {
    switch (item.type) {
      case 'file':
        onViewChange('files');
        break;
      case 'event':
        onViewChange('calendar');
        break;
      case 'activity':
        onViewChange('activity');
        break;
      default:
        break;
    }
    setShowResults(false);
    setIsExpanded(false);
  };

  const clearSearch = () => {
    onChange('');
    setIsExpanded(false);
    setShowResults(false);
  };

  return (
    <div ref={searchRef} className="relative">
      <div className={`flex items-center transition-all duration-200 ${
        isExpanded ? 'w-80' : 'w-64'
      }`}>
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            ref={inputRef}
            id="search"
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Search files, events, activities..."
            className="w-full pl-10 pr-20 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white transition-all duration-200 text-sm"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            {value && (
              <button
                onClick={clearSearch}
                className="p-1 hover:bg-slate-200 rounded-md transition-colors"
              >
                <X className="w-3 h-3 text-slate-400" />
              </button>
            )}
            <kbd className="px-2 py-1 text-xs font-medium text-slate-500 bg-slate-200 rounded border">
              ⌘K
            </kbd>
          </div>
        </div>
      </div>

      {/* Search Results */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-slate-200 z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs text-slate-500 px-3 py-2 border-b border-slate-100">
              Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
            </div>
            
            <div className="py-2">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="w-full flex items-center space-x-3 px-3 py-2.5 hover:bg-slate-50 rounded-lg transition-colors text-left"
                >
                  {getItemIcon(item.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-800 truncate">
                        {item.title}
                      </p>
                      <span className="text-xs text-slate-500 px-2 py-1 bg-slate-100 rounded-full">
                        {getItemTypeLabel(item.type)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <p className="text-xs text-slate-600">{item.subject}</p>
                      <span className="text-xs text-slate-400">•</span>
                      <p className="text-xs text-slate-600">{item.category}</p>
                      {item.date && (
                        <>
                          <span className="text-xs text-slate-400">•</span>
                          <p className="text-xs text-slate-600 flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {new Date(item.date).toLocaleDateString()}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;