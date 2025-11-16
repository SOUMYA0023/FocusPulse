import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const TimerContext = createContext();

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};

export const TimerProvider = ({ children }) => {
  // Timer states
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'
  
  // Session tracking
  const [sessions, setSessions] = useState([]);
  const [todaySessions, setTodaySessions] = useState(0);
  const [totalFocusMinutes, setTotalFocusMinutes] = useState(0);
  
  // Weekly data for chart
  const [weeklyData, setWeeklyData] = useState([]);

  // Load data from localStorage on initial render
  useEffect(() => {
    const savedSessions = localStorage.getItem('focusSessions');
    if (savedSessions) {
      const parsedSessions = JSON.parse(savedSessions);
      setSessions(parsedSessions);
      
      // Calculate today's sessions
      const today = new Date().toISOString().split('T')[0];
      const todaySessionsCount = parsedSessions.filter(session => 
        session.date === today && session.type === 'focus'
      ).length;
      setTodaySessions(todaySessionsCount);
      
      // Calculate total focus minutes today
      const todayFocusMinutes = parsedSessions
        .filter(session => session.date === today && session.type === 'focus')
        .reduce((total, session) => total + session.duration, 0);
      setTotalFocusMinutes(todayFocusMinutes);
    }
    
    // Load weekly data
    const savedWeeklyData = localStorage.getItem('weeklyData');
    if (savedWeeklyData) {
      setWeeklyData(JSON.parse(savedWeeklyData));
    } else {
      // Initialize weekly data if not present
      initializeWeeklyData();
    }
    
    // Load timer state
    const savedTimerState = localStorage.getItem('timerState');
    if (savedTimerState) {
      const { timeLeft: savedTime, isActive: savedActive, mode: savedMode } = JSON.parse(savedTimerState);
      setTimeLeft(savedTime);
      setIsActive(savedActive);
      setMode(savedMode);
    }
  }, []);

  // Save timer state to localStorage whenever it changes
  useEffect(() => {
    const timerState = { timeLeft, isActive, mode };
    localStorage.setItem('timerState', JSON.stringify(timerState));
  }, [timeLeft, isActive, mode]);

  // Timer effect
  useEffect(() => {
    let interval = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Timer completed
      handleTimerCompletion();
    }
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Initialize weekly data structure
  const initializeWeeklyData = useCallback(() => {
    const today = new Date();
    const week = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      week.push({ date: dateString, count: 0 });
    }
    
    // Update with existing data
    const savedSessions = localStorage.getItem('focusSessions');
    if (savedSessions) {
      const parsedSessions = JSON.parse(savedSessions);
      week.forEach(day => {
        day.count = parsedSessions.filter(session => 
          session.date === day.date && session.type === 'focus'
        ).length;
      });
    }
    
    setWeeklyData(week);
    localStorage.setItem('weeklyData', JSON.stringify(week));
  }, []);

  // Handle timer completion
  const handleTimerCompletion = useCallback(() => {
    setIsActive(false);
    
    // Record session
    const session = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      type: mode,
      duration: mode === 'focus' ? 25 : 5, // 25 min focus or 5 min break
      timestamp: new Date().toISOString()
    };
    
    // Update sessions
    const newSessions = [...sessions, session];
    setSessions(newSessions);
    localStorage.setItem('focusSessions', JSON.stringify(newSessions));
    
    // If it was a focus session, update counters
    if (mode === 'focus') {
      // Update today's sessions
      const today = new Date().toISOString().split('T')[0];
      const todaySessionsCount = newSessions.filter(s => 
        s.date === today && s.type === 'focus'
      ).length;
      setTodaySessions(todaySessionsCount);
      
      // Update total focus minutes
      const todayFocusMinutes = newSessions
        .filter(s => s.date === today && s.type === 'focus')
        .reduce((total, s) => total + s.duration, 0);
      setTotalFocusMinutes(todayFocusMinutes);
      
      // Update weekly data
      const updatedWeeklyData = [...weeklyData];
      const todayIndex = updatedWeeklyData.findIndex(day => day.date === today);
      if (todayIndex !== -1) {
        updatedWeeklyData[todayIndex].count += 1;
        setWeeklyData(updatedWeeklyData);
        localStorage.setItem('weeklyData', JSON.stringify(updatedWeeklyData));
      }
    }
    
    // Switch mode and reset timer
    if (mode === 'focus') {
      setMode('break');
      setTimeLeft(5 * 60); // 5 minutes break
    } else {
      setMode('focus');
      setTimeLeft(25 * 60); // 25 minutes focus
    }
  }, [mode, sessions, weeklyData]);

  // Timer controls
  const startTimer = () => setIsActive(true);
  const pauseTimer = () => setIsActive(false);
  const resetTimer = () => {
    setIsActive(false);
    setMode('focus');
    setTimeLeft(25 * 60); // Reset to 25 minutes
  };

  // Format time for display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get mode display text
  const getModeText = () => {
    return mode === 'focus' ? 'Focus Time' : 'Break Time';
  };

  // Get mode color
  const getModeColor = () => {
    return mode === 'focus' ? 'text-red-500' : 'text-green-500';
  };

  return (
    <TimerContext.Provider value={{
      timeLeft,
      isActive,
      mode,
      sessions,
      todaySessions,
      totalFocusMinutes,
      weeklyData,
      startTimer,
      pauseTimer,
      resetTimer,
      formatTime,
      getModeText,
      getModeColor
    }}>
      {children}
    </TimerContext.Provider>
  );
};