import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User, FileText, Calendar, Activity, Upload, Clock, CheckCircle } from 'lucide-react';

const ChatBot = ({ isOpen, onClose, user, activeView, onViewChange }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `Hello ${user.name}! 👋 I'm your StudyFlow assistant. I can help you with:\n\n• **File Management** - Upload, organize, and find your files\n• **Calendar & Deadlines** - Create events and manage deadlines\n• **Activity Tracking** - Log tasks and track your progress\n• **Dashboard Overview** - Check your stats and recent activity\n\nWhat would you like to do today?`,
      timestamp: new Date()
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sampleFiles = [
    { name: 'Machine Learning Notes.pdf', subject: 'Computer Science', size: '2.4 MB' },
    { name: 'Lab Data Analysis.xlsx', subject: 'Chemistry', size: '890 KB' },
    { name: 'Research Paper Draft.docx', subject: 'Literature', size: '1.2 MB' }
  ];

  const sampleDeadlines = [
    { title: 'ML Assignment Due', date: 'Jan 15', subject: 'Computer Science', priority: 'High' },
    { title: 'Chemistry Lab Report', date: 'Jan 18', subject: 'Chemistry', priority: 'Medium' },
    { title: 'Literature Review', date: 'Jan 20', subject: 'Literature', priority: 'Medium' }
  ];

  const processUserMessage = async (message) => {
    const lowerMessage = message.toLowerCase();
    
    // File-related queries
    if (lowerMessage.includes('file') || lowerMessage.includes('upload') || lowerMessage.includes('document')) {
      if (lowerMessage.includes('show') || lowerMessage.includes('list') || lowerMessage.includes('view')) {
        return {
          content: `Here are your recent files:\n\n${sampleFiles.map(file => 
            `📄 **${file.name}**\n   Subject: ${file.subject} | Size: ${file.size}`
          ).join('\n\n')}\n\nWould you like me to take you to the Files section to manage them?`,
          action: 'show_files'
        };
      }
      if (lowerMessage.includes('upload') || lowerMessage.includes('add')) {
        onViewChange('files');
        return {
          content: `I've taken you to the Files section! 📁\n\nYou can now:\n• Click "Upload Files" to add new documents\n• Organize files by subject\n• Search and filter your files\n• Star important files\n\nThe upload area is ready for drag & drop or you can click the upload button.`,
          action: 'navigate_files'
        };
      }
      return {
        content: `I can help you with file management! Here's what I can do:\n\n• **Show your files** - "show my files" or "list documents"\n• **Upload files** - "upload files" or "add documents"\n• **Find files** - "find chemistry notes" or "search for [filename]"\n• **Organize files** - Take you to file management\n\nWhat would you like to do with your files?`,
        action: 'file_help'
      };
    }

    // Calendar/deadline queries
    if (lowerMessage.includes('deadline') || lowerMessage.includes('calendar') || lowerMessage.includes('event') || lowerMessage.includes('schedule')) {
      if (lowerMessage.includes('show') || lowerMessage.includes('list') || lowerMessage.includes('view') || lowerMessage.includes('upcoming')) {
        return {
          content: `Here are your upcoming deadlines:\n\n${sampleDeadlines.map(deadline => 
            `⏰ **${deadline.title}**\n   Due: ${deadline.date} | Subject: ${deadline.subject} | Priority: ${deadline.priority}`
          ).join('\n\n')}\n\nWould you like me to take you to the Calendar to manage these?`,
          action: 'show_deadlines'
        };
      }
      if (lowerMessage.includes('add') || lowerMessage.includes('create') || lowerMessage.includes('new')) {
        onViewChange('calendar');
        return {
          content: `I've taken you to the Calendar! 📅\n\nYou can now:\n• Click "Add Event" to create new deadlines\n• View your schedule in monthly format\n• Set priorities and reminders\n• Track deadline progress\n\nThe calendar is ready for you to add new events!`,
          action: 'navigate_calendar'
        };
      }
      return {
        content: `I can help you manage your schedule! Here's what I can do:\n\n• **Show deadlines** - "show upcoming deadlines"\n• **Add events** - "create new deadline" or "add event"\n• **View calendar** - Take you to your calendar\n• **Check schedule** - "what's due this week?"\n\nWhat would you like to do with your calendar?`,
        action: 'calendar_help'
      };
    }

    // Activity/progress queries
    if (lowerMessage.includes('activity') || lowerMessage.includes('progress') || lowerMessage.includes('streak') || lowerMessage.includes('task')) {
      if (lowerMessage.includes('show') || lowerMessage.includes('today') || lowerMessage.includes('completed')) {
        return {
          content: `Here's your activity summary:\n\n🔥 **Current Streak**: ${user.streak} days\n✅ **Completed Today**: ${user.completedToday} tasks\n📊 **Total Tasks**: ${user.totalTasks}\n\n**Recent Completions:**\n• Complete ML Assignment (15 pts)\n• Review Chemistry Notes (10 pts)\n• Attend Literature Seminar (20 pts)\n\nGreat work keeping up your streak! 🎉`,
          action: 'show_activity'
        };
      }
      if (lowerMessage.includes('add') || lowerMessage.includes('log') || lowerMessage.includes('track')) {
        onViewChange('activity');
        return {
          content: `I've taken you to Activity Tracker! 📈\n\nYou can now:\n• Click "Add Activity" to log new tasks\n• View your streak calendar\n• Track weekly progress\n• Earn points for completed activities\n\nKeep up that ${user.streak}-day streak! 🔥`,
          action: 'navigate_activity'
        };
      }
      return {
        content: `I can help you track your progress! Here's what I can do:\n\n• **Show activity** - "show today's progress"\n• **Log tasks** - "add new activity" or "log task"\n• **Check streaks** - "what's my streak?"\n• **View progress** - Take you to activity tracker\n\nHow would you like to track your progress today?`,
        action: 'activity_help'
      };
    }

    // Dashboard/overview queries
    if (lowerMessage.includes('dashboard') || lowerMessage.includes('overview') || lowerMessage.includes('summary') || lowerMessage.includes('stats')) {
      onViewChange('dashboard');
      return {
        content: `I've taken you to your Dashboard! 🏠\n\nHere's your quick overview:\n\n📊 **Today's Stats:**\n• ${user.completedToday} tasks completed\n• ${user.streak}-day streak maintained\n• Recent files uploaded\n• Upcoming deadlines visible\n\nYour dashboard shows everything at a glance - perfect for staying on top of your studies!`,
        action: 'navigate_dashboard'
      };
    }

    // Search queries
    if (lowerMessage.includes('find') || lowerMessage.includes('search') || lowerMessage.includes('look for')) {
      return {
        content: `I can help you find anything in StudyFlow! 🔍\n\n**Search Tips:**\n• Use the search bar at the top to find files, events, or activities\n• Try keywords like subject names or file types\n• Search works across all your content\n\n**Quick searches:**\n• "chemistry notes" - finds chemistry files\n• "assignment due" - shows upcoming deadlines\n• "completed tasks" - shows finished activities\n\nWhat are you looking for specifically?`,
        action: 'search_help'
      };
    }

    // Help/general queries
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do') || lowerMessage.includes('how')) {
      return {
        content: `I'm your StudyFlow assistant! Here's everything I can help you with:\n\n📁 **File Management**\n• Upload and organize documents\n• Find and search files\n• Manage by subject or type\n\n📅 **Calendar & Deadlines**\n• Create and track deadlines\n• Manage your schedule\n• Set priorities and reminders\n\n📈 **Activity Tracking**\n• Log daily tasks and progress\n• Maintain study streaks\n• Track points and achievements\n\n🏠 **Dashboard Overview**\n• View stats and summaries\n• Quick access to all features\n• Progress visualization\n\nJust tell me what you need help with!`,
        action: 'general_help'
      };
    }

    // Default response for unrecognized queries
    return {
      content: `I'd be happy to help! I can assist you with:\n\n• **Files** - "show my files" or "upload documents"\n• **Calendar** - "show deadlines" or "add event"\n• **Activity** - "log task" or "show progress"\n• **Navigation** - "go to dashboard" or "open calendar"\n\nCould you be more specific about what you'd like to do? 😊`,
      action: 'clarification'
    };
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(async () => {
      const response = await processUserMessage(inputMessage);
      
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: response.content,
        timestamp: new Date(),
        action: response.action
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const quickActions = [
    { text: 'Show my files', icon: FileText },
    { text: 'Upload documents', icon: Upload },
    { text: 'View deadlines', icon: Calendar },
    { text: 'Add new event', icon: Clock },
    { text: 'Check my progress', icon: Activity },
    { text: 'Show dashboard', icon: CheckCircle }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-end p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">StudyFlow Assistant</h3>
              <p className="text-xs text-slate-500">Always here to help</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex space-x-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-indigo-500' 
                    : 'bg-gradient-to-br from-purple-500 to-indigo-600'
                }`}>
                  {message.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="whitespace-pre-line text-sm leading-relaxed">
                    {message.content}
                  </div>
                  <div className={`text-xs mt-2 ${
                    message.type === 'user' ? 'text-indigo-100' : 'text-slate-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex space-x-3 max-w-[80%]">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="px-4 py-3 bg-slate-100 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="px-4 pb-4">
            <p className="text-xs text-slate-500 mb-3">Quick actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(action.text)}
                  className="flex items-center space-x-2 px-3 py-2 text-xs bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors text-left"
                >
                  <action.icon className="w-3 h-3 text-slate-500" />
                  <span className="text-slate-700">{action.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200">
          <div className="flex items-center space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me anything about your studies..."
              className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isTyping}
              className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatBot;