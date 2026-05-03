import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BusInstance, ROUTES, LatLng } from '../types';
import { cn } from '../lib/utils';
import { Bus, MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
import { motion } from 'motion/react';

// Fix for default marker icons in Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const createBusIcon = (color: string) => {
  const html = renderToStaticMarkup(
    <div 
      className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-white shadow-lg animate-pulse"
      style={{ backgroundColor: color }}
    >
      <Bus size={20} className="text-white" />
      <div 
        className="absolute -bottom-1 w-2 h-2 rounded-full border-2 border-white"
        style={{ backgroundColor: color }}
      />
    </div>
  );
  
  return L.divIcon({
    html,
    className: 'bg-transparent',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

const StopIcon = L.divIcon({
  html: renderToStaticMarkup(<div className="w-3 h-3 bg-white border-2 border-slate-900 rounded-full shadow-sm" />),
  className: 'bg-transparent',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

interface MapViewProps {
  buses: BusInstance[];
  selectedBusId: string | null;
}

const AutoCenter: React.FC<{ position: LatLng | undefined }> = ({ position }) => {
  const map = useMap();
  React.useEffect(() => {
    if (position) {
      map.setView([position.lat, position.lng], map.getZoom(), { animate: true });
    }
  }, [position, map]);
  return null;
};

export const MapDisplay: React.FC<MapViewProps> = ({ buses, selectedBusId }) => {
  const center: [number, number] = [28.5355, 77.1615]; // Delhi-NCR center
  const selectedBus = buses.find(b => b.id === selectedBusId);

  return (
    <div className="w-full h-full bg-slate-900 overflow-hidden relative">
      <MapContainer 
        center={center} 
        zoom={11} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <AutoCenter position={selectedBus?.position} />

        {ROUTES.map(route => (
          <React.Fragment key={route.id}>
            <Polyline 
              positions={route.stops.map(s => [s.location.lat, s.location.lng])}
              pathOptions={{ 
                color: route.color, 
                weight: 3, 
                opacity: 0.4, 
                dashArray: '1, 8',
                lineJoin: 'round'
              }}
            />
            {route.stops.map(stop => (
              <Marker 
                key={stop.id} 
                position={[stop.location.lat, stop.location.lng]} 
                icon={StopIcon}
              >
                <Popup className="custom-popup">
                  <div className="p-1 font-sans text-[10px] font-bold uppercase tracking-wider text-slate-800">
                    STATION: {stop.name}
                  </div>
                </Popup>
              </Marker>
            ))}
          </React.Fragment>
        ))}

        {buses.map(bus => {
          const route = ROUTES.find(r => r.id === bus.routeId);
          const isSelected = selectedBusId === bus.id;
          
          return (
            <Marker
              key={bus.id}
              position={[bus.position.lat, bus.position.lng]}
              icon={createBusIcon(route?.color || '#3b82f6')}
              zIndexOffset={isSelected ? 1000 : 0}
            >
              <Popup>
                <div className="p-2 min-w-[140px] bg-white">
                  <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1 rounded">{bus.id}</span>
                  <h3 className="font-bold text-slate-900 text-xs mt-1">{route?.name}</h3>
                  <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-500 font-mono">
                    <MapPin size={10} />
                    {bus.position.lat.toFixed(3)}, {bus.position.lng.toFixed(3)}
                  </div>
                  <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full" 
                      style={{ backgroundColor: route?.color, width: `${bus.progress * 100}%` }}
                    />
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      
      <div className="absolute top-4 right-4 z-[1000] space-y-2 pointer-events-none">
        <div className="bg-slate-950/80 backdrop-blur-md p-3 border border-slate-800/50 rounded-2xl shadow-2xl min-w-[160px]">
          <h4 className="text-[9px] uppercase font-bold tracking-[0.2em] text-slate-500 mb-3 ml-1">Live Signals</h4>
          <div className="space-y-2">
            {ROUTES.map(r => (
              <div key={r.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor]" style={{ color: r.color, backgroundColor: r.color }} />
                  <span className="text-[10px] font-bold text-slate-300 group-hover:text-white transition-colors">{r.id.split('-')[1]}</span>
                </div>
                <span className="text-[9px] font-mono text-emerald-500/60">ACTIVE</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
