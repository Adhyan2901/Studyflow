import React, { useState } from 'react';
import { Plus, TrendingUp, Target, Calendar, Clock, CheckCircle2, Circle, Star, Award, Flame } from 'lucide-react';

const ActivityTracker = ({ user }) => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: 'Complete ML Assignment',
      completed: true,
      completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      category: 'Study',
      points: 15,
      subject: 'Computer Science'
    },
    {
      id: 2,
      title: 'Review Chemistry Notes',
      completed: true,
      completedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      category: 'Study',
      points: 10,
      subject: 'Chemistry'
    },
    {
      id: 3,
      title: 'Attend Literature Seminar',
      completed: true,
      completedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      category: 'Class',
      points: 20,
      subject: 'Literature'
    },
    {
      id: 4,
      title: 'Practice Calculus Problems',
      completed: false,
      category: 'Study',
      points: 12,
      subject: 'Mathematics'
    },
    {
      id: 5,
      title: 'Submit Lab Report',
      completed: false,
      category: 'Assignment',
      points: 25,
      subject: 'Chemistry'
    }
  ]);

  const [newActivity, setNewActivity] = useState({
    title: '',
    category: 'Study',
    points: 10,
    subject: 'Computer Science'
  });

  const [showAddActivity, setShowAddActivity] = useState(false);

  const categories = ['Study', 'Assignment', 'Class', 'Reading', 'Research', 'Project'];
  const subjects = ['Computer Science', 'Chemistry', 'Literature', 'Mathematics', 'Business'];

  const streakData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const hasActivity = Math.random() > 0.3; // Simulate activity data
    return {
      date,
      hasActivity,
      count: hasActivity ? Math.floor(Math.random() * 5) + 1 : 0
    };
  });

  const todayStats = {
    completed: activities.filter(a => a.completed && 
      new Date(a.completedAt).toDateString() === new Date().toDateString()).length,
    totalPoints: activities
      .filter(a => a.completed && 
        new Date(a.completedAt).toDateString() === new Date().toDateString())
      .reduce((sum, a) => sum + a.points, 0),
    streak: user.streak,
    weeklyGoal: 100,
    weeklyProgress: 75
  };

  const handleAddActivity = (e) => {
    e.preventDefault();
    const activity = {
      id: activities.length + 1,
      ...newActivity,
      completed: false
    };
    setActivities([activity, ...activities]);
    setNewActivity({
      title: '',
      category: 'Study',
      points: 10,
      subject: 'Computer Science'
    });
    setShowAddActivity(false);
  };

  const toggleActivity = (activityId) => {
    setActivities(activities.map(activity =>
      activity.id === activityId 
        ? { 
            ...activity, 
            completed: !activity.completed,
            completedAt: !activity.completed ? new Date() : null
          }
        : activity
    ));
  };

  const getActivityIntensity = (count) => {
    if (count === 0) return 'bg-slate-100';
    if (count <= 1) return 'bg-green-200';
    if (count <= 3) return 'bg-green-400';
    return 'bg-green-600';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Study': 'bg-blue-100 text-blue-700',
      'Assignment': 'bg-purple-100 text-purple-700',
      'Class': 'bg-indigo-100 text-indigo-700',
      'Reading': 'bg-emerald-100 text-emerald-700',
      'Research': 'bg-amber-100 text-amber-700',
      'Project': 'bg-red-100 text-red-700'
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  const formatTimeAgo = (date) => {
    if (!date) return '';
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    if (hours < 24) return `${hours} hours ago`;
    
    const days = Math.floor(hours / 24);
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Activity Tracker</h2>
            <p className="text-slate-600">Track your daily progress and maintain streaks</p>
          </div>
          
          <button
            onClick={() => setShowAddActivity(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add Activity</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Flame className="w-8 h-8" />
            <span className="text-2xl font-bold">{todayStats.streak}</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Day Streak</h3>
          <p className="text-orange-100 text-sm">Keep it going! 🔥</p>
        </div>

        <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle2 className="w-8 h-8" />
            <span className="text-2xl font-bold">{todayStats.completed}</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Completed Today</h3>
          <p className="text-green-100 text-sm">Tasks finished</p>
        </div>

        <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Star className="w-8 h-8" />
            <span className="text-2xl font-bold">{todayStats.totalPoints}</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Points Today</h3>
          <p className="text-blue-100 text-sm">Experience earned</p>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8" />
            <span className="text-2xl font-bold">{todayStats.weeklyProgress}%</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Weekly Goal</h3>
          <p className="text-purple-100 text-sm">Progress this week</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-800">Today's Activities</h3>
              <div className="text-sm text-slate-500">
                {activities.filter(a => a.completed).length} of {activities.length} completed
              </div>
            </div>

            <div className="space-y-3">
              {activities.map((activity) => (
                <div key={activity.id} className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  activity.completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-slate-200 bg-white hover:border-indigo-200 hover:shadow-sm'
                }`}>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleActivity(activity.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                        activity.completed
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-slate-300 hover:border-indigo-500'
                      }`}
                    >
                      {activity.completed && <CheckCircle2 className="w-4 h-4 mx-auto" />}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium ${
                          activity.completed 
                            ? 'text-green-700 line-through' 
                            : 'text-slate-800'
                        }`}>
                          {activity.title}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                            {activity.category}
                          </span>
                          <div className="flex items-center space-x-1 text-xs text-amber-600">
                            <Star className="w-3 h-3 fill-current" />
                            <span>{activity.points}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-slate-600">{activity.subject}</span>
                        {activity.completed && (
                          <span className="text-xs text-green-600">
                            {formatTimeAgo(activity.completedAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Streak Calendar & Progress */}
        <div className="space-y-6">
          {/* Activity Streak */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Activity Streak</h3>
            
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <div key={index} className="text-xs text-slate-500 text-center font-medium">
                  {day}
                </div>
              ))}
              
              {streakData.map((day, index) => (
                <div
                  key={index}
                  className={`w-6 h-6 rounded-sm ${getActivityIntensity(day.count)}`}
                  title={`${day.date.toDateString()}: ${day.count} activities`}
                />
              ))}
            </div>
            
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Less</span>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-slate-100 rounded-sm" />
                <div className="w-3 h-3 bg-green-200 rounded-sm" />
                <div className="w-3 h-3 bg-green-400 rounded-sm" />
                <div className="w-3 h-3 bg-green-600 rounded-sm" />
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Weekly Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Weekly Progress</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-600">Goal Progress</span>
                  <span className="text-sm font-medium text-slate-800">
                    {todayStats.weeklyProgress}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${todayStats.weeklyProgress}%` }}
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span className="text-sm text-slate-600">This Week</span>
                </div>
                <span className="text-sm font-medium text-slate-800">
                  {activities.filter(a => a.completed).length * 10} pts
                </span>
              </div>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-amber-800 mb-2">Study Streak Master</h3>
              <p className="text-sm text-amber-600">
                You've maintained a {user.streak}-day streak! Keep up the great work.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Activity Modal */}
      {showAddActivity && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Add New Activity</h3>
            
            <form onSubmit={handleAddActivity} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Activity Title</label>
                <input
                  type="text"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., Complete math homework"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                  <select
                    value={newActivity.category}
                    onChange={(e) => setNewActivity({...newActivity, category: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Points</label>
                  <input
                    type="number"
                    value={newActivity.points}
                    onChange={(e) => setNewActivity({...newActivity, points: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    min="1"
                    max="50"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                <select
                  value={newActivity.subject}
                  onChange={(e) => setNewActivity({...newActivity, subject: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddActivity(false)}
                  className="px-4 py-2 text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Add Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityTracker;