/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MapDisplay } from './components/MapDisplay';
import { useBusSimulation } from './hooks/useBusSimulation';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Satellite, ShieldCheck, Wifi } from 'lucide-react';

export default function App() {
  const { buses } = useBusSimulation();
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* App Sidebar */}
      <Sidebar 
        buses={buses} 
        selectedBusId={selectedBusId} 
        onSelectBus={setSelectedBusId} 
      />

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col h-full">
        {/* Top Floating Status Bar */}
        <header className="absolute top-6 left-6 right-6 flex justify-between items-center z-[1001] pointer-events-none">
          <div className="flex gap-4 items-center">
            <motion.div 
               initial={{ y: -20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="bg-slate-950/80 backdrop-blur-xl px-4 py-2 rounded-full border border-slate-800 shadow-2xl pointer-events-auto flex items-center gap-3"
            >
              <div className="flex items-center gap-2 pr-3 border-r border-slate-800">
                <Satellite size={14} className="text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">NCR GPS Grid</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-amber-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Simulating Live Nodes: {buses.length}</span>
              </div>
            </motion.div>
          </div>

          <div className="flex gap-3 pointer-events-auto">
             <div className="bg-slate-950/80 backdrop-blur-xl p-2 px-3 rounded-full border border-slate-800 flex items-center gap-2">
                <Wifi size={14} className="text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Secure Link</span>
             </div>
             <div className="bg-slate-950/80 backdrop-blur-xl p-2 px-3 rounded-full border border-slate-800 flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Fleet Auth</span>
             </div>
          </div>
        </header>

        {/* The Map */}
        <div className="flex-1">
          <MapDisplay 
            buses={buses} 
            selectedBusId={selectedBusId} 
          />
        </div>

        {/* Bottom Metadata Layer */}
        <footer className="absolute bottom-6 left-6 right-6 z-[1001] pointer-events-none flex justify-end">
           <AnimatePresence>
             {selectedBusId && (
               <motion.div 
                 initial={{ y: 50, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 exit={{ y: 50, opacity: 0 }}
                 className="bg-slate-950/90 backdrop-blur-xl p-6 rounded-2xl border border-emerald-500/30 shadow-2xl w-96 pointer-events-auto"
               >
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                       <Activity className="text-emerald-400" size={20} />
                    </div>
                    <div>
                       <h2 className="text-sm font-bold text-white">Telemetry Detail: {buses.find(b => b.id === selectedBusId)?.id}</h2>
                       <p className="text-[10px] text-emerald-500 font-mono tracking-tighter">Real-time Latency: 12ms • Status: Nominal</p>
                    </div>
                 </div>
                 <div className="space-y-2">
                   <div className="flex justify-between text-[11px]">
                      <span className="text-slate-500">Route Reliability</span>
                      <span className="text-emerald-400 font-bold">99.8%</span>
                   </div>
                   <div className="h-1 w-full bg-slate-800 rounded-full">
                      <div className="h-full bg-emerald-500/60 w-[95%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                   </div>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
        </footer>
      </main>
    </div>
  );
}
