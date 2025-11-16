import React from 'react';
import { motion } from 'framer-motion';
import { useTimer } from '../context/TimerContext';

const Timer = () => {
  const { timeLeft, formatTime, getModeText, getModeColor } = useTimer();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center"
    >
      <motion.div 
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 500,
          damping: 30
        }}
        className={`text-xl font-semibold mb-4 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm`}
      >
        <span className={getModeColor().replace('text-', 'text-')}>
          {getModeText()}
        </span>
      </motion.div>
      
      <motion.div 
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
        <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
          <span className="text-6xl font-bold text-white tracking-tighter">
            {formatTime(timeLeft)}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Timer;