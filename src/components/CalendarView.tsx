import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus, Clock, AlertCircle, CheckCircle2, MapPin } from 'lucide-react';

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [selectedDate, setSelectedDate] = useState(null);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Machine Learning Assignment Due',
      date: new Date(2025, 0, 15),
      time: '23:59',
      type: 'deadline',
      subject: 'Computer Science',
      priority: 'high',
      completed: false,
      description: 'Complete neural network implementation'
    },
    {
      id: 2,
      title: 'Chemistry Lab Session',
      date: new Date(2025, 0, 16),
      time: '14:00',
      type: 'class',
      subject: 'Chemistry',
      priority: 'medium',
      completed: false,
      description: 'Organic chemistry practical'
    },
    {
      id: 3,
      title: 'Literature Review Meeting',
      date: new Date(2025, 0, 18),
      time: '10:30',
      type: 'meeting',
      subject: 'Literature',
      priority: 'medium',
      completed: false,
      description: 'Discuss research progress with advisor'
    },
    {
      id: 4,
      title: 'Project Presentation',
      date: new Date(2025, 0, 20),
      time: '15:00',
      type: 'presentation',
      subject: 'Business',
      priority: 'high',
      completed: false,
      description: 'Final project presentation to panel'
    }
  ]);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: new Date(),
    time: '09:00',
    type: 'deadline',
    subject: 'Computer Science',
    priority: 'medium',
    description: ''
  });

  const subjects = ['Computer Science', 'Chemistry', 'Literature', 'Business', 'Mathematics'];
  const eventTypes = ['deadline', 'class', 'meeting', 'presentation', 'study', 'exam'];
  const priorities = ['low', 'medium', 'high'];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingWeekDay = firstDay.getDay();

    const days = [];
    
    // Previous month days
    for (let i = 0; i < startingWeekDay; i++) {
      const prevDate = new Date(year, month, -startingWeekDay + i + 1);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    
    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true });
    }
    
    // Next month days
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextDate = new Date(year, month + 1, day);
      days.push({ date: nextDate, isCurrentMonth: false });
    }
    
    return days;
  };

  const getEventsForDate = (date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const getEventTypeColor = (type, priority) => {
    const baseColors = {
      deadline: 'red',
      class: 'blue',
      meeting: 'purple',
      presentation: 'indigo',
      study: 'green',
      exam: 'orange'
    };
    
    const color = baseColors[type] || 'slate';
    const intensity = priority === 'high' ? '600' : priority === 'medium' ? '500' : '400';
    
    return `bg-${color}-${intensity} text-white`;
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-3 h-3 text-red-500" />;
      case 'medium':
        return <Clock className="w-3 h-3 text-amber-500" />;
      default:
        return <CheckCircle2 className="w-3 h-3 text-green-500" />;
    }
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    const event = {
      id: events.length + 1,
      ...newEvent,
      completed: false
    };
    setEvents([...events, event]);
    setNewEvent({
      title: '',
      date: new Date(),
      time: '09:00',
      type: 'deadline',
      subject: 'Computer Science',
      priority: 'medium',
      description: ''
    });
    setShowAddEvent(false);
  };

  const toggleEventComplete = (eventId) => {
    setEvents(events.map(event =>
      event.id === eventId ? { ...event, completed: !event.completed } : event
    ));
  };

  const deleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const days = getDaysInMonth(currentDate);
  const todayEvents = getEventsForDate(new Date());
  const upcomingEvents = events
    .filter(event => event.date >= new Date() && !event.completed)
    .sort((a, b) => a.date - b.date)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Calendar</h2>
            <p className="text-slate-600">Manage your deadlines and schedule</p>
          </div>
          
          <button
            onClick={() => setShowAddEvent(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Add Event</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h3 className="text-xl font-semibold text-slate-800">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                  </button>
                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5 text-slate-600" />
                  </button>
                </div>
              </div>
              
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-4 py-2 text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                Today
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map(day => (
                <div key={day} className="p-3 text-center text-sm font-medium text-slate-600">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => {
                const dayEvents = getEventsForDate(day.date);
                const isSelected = selectedDate?.toDateString() === day.date.toDateString();
                
                return (
                  <div
                    key={index}
                    onClick={() => setSelectedDate(day.date)}
                    className={`min-h-[120px] p-2 border border-slate-100 rounded-lg cursor-pointer transition-all hover:shadow-sm ${
                      !day.isCurrentMonth ? 'bg-slate-50 text-slate-400' : 
                      isToday(day.date) ? 'bg-indigo-50 border-indigo-200' :
                      isSelected ? 'bg-purple-50 border-purple-200' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm font-medium ${
                        isToday(day.date) ? 'text-indigo-600' :
                        !day.isCurrentMonth ? 'text-slate-400' : 'text-slate-800'
                      }`}>
                        {day.date.getDate()}
                      </span>
                      {isToday(day.date) && (
                        <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="space-y-1">
                      {dayEvents.slice(0, 3).map(event => (
                        <div
                          key={event.id}
                          className={`px-2 py-1 rounded text-xs font-medium truncate ${getEventTypeColor(event.type, event.priority)} ${
                            event.completed ? 'opacity-60 line-through' : ''
                          }`}
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 3 && (
                        <div className="text-xs text-slate-500 px-2">
                          +{dayEvents.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Today's Events */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Today's Events</h3>
            
            {todayEvents.length === 0 ? (
              <p className="text-slate-500 text-sm">No events today</p>
            ) : (
              <div className="space-y-3">
                {todayEvents.map(event => (
                  <div key={event.id} className="flex items-start space-x-3 p-3 rounded-lg border border-slate-100">
                    <div className="flex-shrink-0 mt-1">
                      {getPriorityIcon(event.priority)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium text-sm ${event.completed ? 'line-through opacity-60' : 'text-slate-800'}`}>
                          {event.title}
                        </h4>
                        <button
                          onClick={() => toggleEventComplete(event.id)}
                          className="text-slate-400 hover:text-indigo-600"
                        >
                          <CheckCircle2 className={`w-4 h-4 ${event.completed ? 'text-green-500 fill-current' : ''}`} />
                        </button>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{event.time} • {event.subject}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Upcoming</h3>
            
            {upcomingEvents.length === 0 ? (
              <p className="text-slate-500 text-sm">No upcoming events</p>
            ) : (
              <div className="space-y-3">
                {upcomingEvents.map(event => (
                  <div key={event.id} className="p-3 rounded-lg border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm text-slate-800">{event.title}</h4>
                      {getPriorityIcon(event.priority)}
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>{event.date.toLocaleDateString()} at {event.time}</span>
                      <span>{event.subject}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Add New Event</h3>
            
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={newEvent.date.toISOString().split('T')[0]}
                    onChange={(e) => setNewEvent({...newEvent, date: new Date(e.target.value)})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {eventTypes.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                  <select
                    value={newEvent.subject}
                    onChange={(e) => setNewEvent({...newEvent, subject: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
                  <select
                    value={newEvent.priority}
                    onChange={(e) => setNewEvent({...newEvent, priority: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {priorities.map(priority => (
                      <option key={priority} value={priority}>
                        {priority.charAt(0).toUpperCase() + priority.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  rows="3"
                />
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddEvent(false)}
                  className="px-4 py-2 text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;