import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, TrendingUp, Upload, Plus, CheckCircle, AlertCircle, Target, Zap } from 'lucide-react';

const Dashboard = ({ user, onViewChange }) => {
  const [stats, setStats] = useState({
    totalFiles: 156,
    pendingDeadlines: 4,
    completedToday: user.completedToday,
    weeklyProgress: 85
  });

  const upcomingDeadlines = [
    {
      id: 1,
      title: 'Machine Learning Assignment',
      subject: 'Computer Science',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      priority: 'high',
      completed: false
    },
    {
      id: 2,
      title: 'Research Paper Draft',
      subject: 'Literature',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      priority: 'medium',
      completed: false
    },
    {
      id: 3,
      title: 'Lab Report Submission',
      subject: 'Chemistry',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      priority: 'low',
      completed: false
    }
  ];

  const recentFiles = [
    {
      id: 1,
      name: 'Neural_Networks_Notes.pdf',
      subject: 'AI/ML',
      uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      size: '2.4 MB'
    },
    {
      id: 2,
      name: 'Chemistry_Lab_Data.xlsx',
      subject: 'Chemistry',
      uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      size: '890 KB'
    },
    {
      id: 3,
      name: 'Literature_Review.docx',
      subject: 'Literature',
      uploadedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      size: '1.2 MB'
    }
  ];

  const quickActions = [
    {
      id: 'upload',
      title: 'Upload Files',
      description: 'Add new documents or assignments',
      icon: Upload,
      action: () => onViewChange('files'),
      color: 'indigo'
    },
    {
      id: 'deadline',
      title: 'Add Deadline',
      description: 'Schedule upcoming assignments',
      icon: Calendar,
      action: () => onViewChange('calendar'),
      color: 'purple'
    },
    {
      id: 'task',
      title: 'Log Activity',
      description: 'Track your daily progress',
      icon: Plus,
      action: () => onViewChange('activity'),
      color: 'emerald'
    }
  ];

  const formatTimeAgo = (date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const getDaysUntil = (date) => {
    const diff = date.getTime() - Date.now();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Good morning, {user.name}! ☀️</h2>
              <p className="text-indigo-100 text-lg">Ready to make today productive?</p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="text-xl font-bold">{user.streak}</span>
              </div>
              <p className="text-indigo-100 text-sm">Day Streak</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm">Completed Today</p>
                  <p className="text-2xl font-bold">{stats.completedToday}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-300" />
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm">Total Files</p>
                  <p className="text-2xl font-bold">{stats.totalFiles}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-300" />
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm">Weekly Progress</p>
                  <p className="text-2xl font-bold">{stats.weeklyProgress}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-emerald-300" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={action.action}
                  className={`p-4 rounded-xl border-2 border-dashed transition-all duration-200 hover:scale-105 hover:shadow-md group ${
                    action.color === 'indigo' ? 'border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50' :
                    action.color === 'purple' ? 'border-purple-200 hover:border-purple-300 hover:bg-purple-50' :
                    'border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50'
                  }`}
                >
                  <action.icon className={`w-6 h-6 mb-3 mx-auto ${
                    action.color === 'indigo' ? 'text-indigo-500' :
                    action.color === 'purple' ? 'text-purple-500' :
                    'text-emerald-500'
                  }`} />
                  <h4 className="font-medium text-slate-800 mb-1">{action.title}</h4>
                  <p className="text-sm text-slate-600">{action.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Files */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-800">Recent Files</h3>
              <button
                onClick={() => onViewChange('files')}
                className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
              >
                View All
              </button>
            </div>
            
            <div className="space-y-3">
              {recentFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 text-sm">{file.name}</p>
                      <p className="text-xs text-slate-500">{file.subject} • {file.size}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">{formatTimeAgo(file.uploadedAt)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-800">Upcoming Deadlines</h3>
              <button
                onClick={() => onViewChange('calendar')}
                className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
              >
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => {
                const daysUntil = getDaysUntil(deadline.dueDate);
                return (
                  <div key={deadline.id} className="p-4 rounded-lg border border-slate-100 hover:shadow-sm transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-slate-800 text-sm">{deadline.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(deadline.priority)}`}>
                        {deadline.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mb-2">{deadline.subject}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>{daysUntil} days left</span>
                      </div>
                      {daysUntil <= 2 && (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress Overview */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">This Week's Progress</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600">Weekly Goal</span>
                  <span className="text-sm font-medium text-slate-800">{stats.weeklyProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${stats.weeklyProgress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm text-slate-600">Daily Streak</span>
                  </div>
                  <span className="text-sm font-medium text-slate-800">{user.streak} days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;