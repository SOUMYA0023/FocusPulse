import React from 'react';
import { motion } from 'framer-motion';
import { useTimer } from '../context/TimerContext';
import WeeklyChart from './WeeklyChart';

const Analytics = () => {
  const { todaySessions, totalFocusMinutes } = useTimer();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Today's Progress</h2>
        
        <div className="grid grid-cols-1 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 p-5 rounded-2xl border border-white/10"
          >
            <div className="text-purple-200 text-sm font-medium">Sessions Completed</div>
            <div className="text-3xl font-bold text-white mt-1">{todaySessions}</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="bg-gradient-to-r from-indigo-500/30 to-blue-500/30 p-5 rounded-2xl border border-white/10"
          >
            <div className="text-indigo-200 text-sm font-medium">Focus Minutes</div>
            <div className="text-3xl font-bold text-white mt-1">{totalFocusMinutes}</div>
          </motion.div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl"
      >
        <WeeklyChart />
      </motion.div>
    </div>
  );
};

export default Analytics;