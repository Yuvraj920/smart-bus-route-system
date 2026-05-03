import React, { useState } from 'react';
import { MoreVertical, Bus, Navigation, Clock, MapPin, Gauge, Layers, Activity } from 'lucide-react';
import { BusInstance, ROUTES } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  buses: BusInstance[];
  selectedBusId: string | null;
  onSelectBus: (id: string | null) => void;
}

type Tab = 'fleet' | 'routes';

export const Sidebar: React.FC<SidebarProps> = ({ buses, selectedBusId, onSelectBus }) => {
  const [activeTab, setActiveTab] = useState<Tab>('fleet');

  return (
    <aside className="w-80 h-full bg-slate-950 border-r border-slate-800 flex flex-col z-50">
      <div className="p-6 border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <Bus className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">SwiftTransit</h1>
            <p className="text-[10px] text-emerald-500 font-mono font-bold tracking-widest uppercase">Live Telemetry System</p>
          </div>
        </div>

        <div className="flex bg-slate-900/50 p-1 rounded-xl border border-slate-800">
          {(['fleet', 'routes'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                activeTab === tab 
                  ? "bg-slate-800 text-white shadow-inner" 
                  : "text-slate-500 hover:text-slate-300"
              )}
            >
              {tab === 'fleet' ? <Activity size={12} /> : <Layers size={12} />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'fleet' ? (
            <motion.div
              key="fleet-tab"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-3"
            >
              <h3 className="px-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Active Fleet ({buses.length})</h3>
              {buses.map(bus => {
                const route = ROUTES.find(r => r.id === bus.routeId);
                const isSelected = selectedBusId === bus.id;
                
                return (
                  <motion.div
                    key={bus.id}
                    layoutId={bus.id}
                    onClick={() => onSelectBus(isSelected ? null : bus.id)}
                    className={cn(
                      "group relative p-4 rounded-2xl border transition-all cursor-pointer overflow-hidden backdrop-blur-sm",
                      isSelected 
                        ? "bg-slate-900 border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.4)]" 
                        : "bg-slate-900/40 border-slate-800/50 hover:border-slate-700 hover:bg-slate-900/60"
                    )}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                           <span className="text-[10px] font-mono font-bold text-emerald-500 px-1.5 py-0.5 bg-emerald-500/10 rounded uppercase">Live</span>
                           <span className="text-xs font-bold text-white tracking-tight">{bus.id}</span>
                        </div>
                        <p className="text-[9px] text-slate-400 font-medium">{route?.name}</p>
                      </div>
                      <div className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" style={{ color: route?.color, backgroundColor: route?.color }} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/30">
                        <p className="text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">ETA</p>
                        <div className="flex items-center gap-1.5 text-[11px] text-white font-bold">
                          <Clock size={10} className="text-amber-500" />
                          {Math.floor((1 - bus.progress) * 45)}m
                        </div>
                      </div>
                      <div className="p-2 rounded-xl bg-slate-950/40 border border-slate-800/30">
                        <p className="text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">Speed</p>
                        <div className="flex items-center gap-1.5 text-[11px] text-white font-bold">
                          <Gauge size={10} className="text-blue-500" />
                          {Math.floor(30 + Math.random() * 20)}kph
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800/30">
                       <div className="flex justify-between items-center text-[9px] text-slate-500 mb-2">
                          <span className="font-mono">{bus.position.lat.toFixed(3)}, {bus.position.lng.toFixed(3)}</span>
                          <span className="text-emerald-500 font-bold">{Math.round(bus.progress * 100)}%</span>
                       </div>
                       <div className="h-1 w-full bg-slate-800/50 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full rounded-full"
                            style={{ backgroundColor: route?.color }}
                            animate={{ width: `${bus.progress * 100}%` }}
                            transition={{ type: 'spring', bounce: 0 }}
                          />
                       </div>
                    </div>

                    {isSelected && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-slate-800/30 space-y-2"
                      >
                         <div className="flex items-center gap-2">
                           <MapPin size={12} className="text-slate-500" />
                           <span className="text-[10px] text-slate-300 truncate tracking-tight">{route?.stops[route.stops.length - 1].name}</span>
                         </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="routes-tab"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
               <h3 className="px-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Transit Network</h3>
               {ROUTES.map(route => (
                <div key={route.id} className="group p-4 bg-slate-900/40 border border-slate-800/50 rounded-2xl hover:border-slate-700 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-1.5 h-10 rounded-full shadow-lg" style={{ backgroundColor: route.color }} />
                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-white mb-0.5">{route.name}</h4>
                      <div className="flex items-center gap-3">
                         <span className="text-[9px] text-slate-500 font-medium uppercase tracking-tighter">{route.stops.length} Checkpoints</span>
                         <span className="text-[9px] text-emerald-500/80 font-bold uppercase tracking-widest">• Operational</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex flex-wrap gap-1">
                     {route.stops.slice(0, 3).map(stop => (
                       <span key={stop.id} className="text-[8px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-slate-500">{stop.name}</span>
                     ))}
                     {route.stops.length > 3 && <span className="text-[8px] text-slate-600 self-center">+{route.stops.length - 3}</span>}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-slate-950 border-t border-slate-800/50">
         <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">Console</span>
            <div className="flex items-center gap-1.5">
               <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
               <span className="text-[9px] font-mono text-emerald-500">LINK_ACTIVE</span>
            </div>
         </div>
         <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800 font-mono text-[9px] text-slate-400 leading-relaxed">
            <p className="flex justify-between"><span>SIGNAL:</span> <span className="text-white">98.2%</span></p>
            <p className="flex justify-between"><span>UPTIME:</span> <span className="text-white">42:11:04</span></p>
            <p className="flex justify-between"><span>GRID:</span> <span className="text-white">DL-NCR-01</span></p>
         </div>
      </div>
    </aside>
  );
};
