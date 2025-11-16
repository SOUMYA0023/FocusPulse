import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import Timer from './components/Timer';
import Controls from './components/Controls';
import Analytics from './components/Analytics';
import { TimerProvider } from './context/TimerContext';
import Hourglass from './components/Hourglass';

function App() {
  return (
    <TimerProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-pink-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-60 h-60 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="w-full max-w-6xl z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">FocusPulse</h1>
            <p className="text-purple-200 text-lg">Elevate your productivity with immersive focus sessions</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Hourglass 3D Visualization */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-6 shadow-2xl"
            >
              <div className="h-96 rounded-2xl overflow-hidden bg-black/20">
                <Canvas>
                  <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                  <OrbitControls 
                    enableZoom={false} 
                    enablePan={false} 
                    autoRotate 
                    autoRotateSpeed={0.5}
                  />
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} intensity={1} />
                  <Hourglass />
                </Canvas>
              </div>
              
              {/* Timer Display */}
              <div className="mt-6">
                <Timer />
              </div>
              
              {/* Controls */}
              <div className="mt-6">
                <Controls />
              </div>
            </motion.div>

            {/* Analytics Panel */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-8"
            >
              <Analytics />
            </motion.div>
          </div>
        </div>

        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 text-center text-purple-200 text-sm z-10"
        >
          <p>© {new Date().getFullYear()} FocusPulse. Made with ❤️ for students and developers.</p>
        </motion.footer>
      </div>
    </TimerProvider>
  );
}

export default App;