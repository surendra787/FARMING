import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Phone, Navigation, Building2, Store } from 'lucide-react';

// Fix default Leaflet marker icon paths in React bundle
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

export const MapCentersPage = () => {
  const { t } = useLanguage();
  const [centers, setCenters] = useState([]);
  const [userPos, setUserPos] = useState([28.6139, 77.2090]); // Default Delhi / PB coords

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          setUserPos([lat, lon]);
          fetchCenters(lat, lon);
        },
        () => fetchCenters(28.6139, 77.2090)
      );
    } else {
      fetchCenters(28.6139, 77.2090);
    }
  }, []);

  const fetchCenters = async (lat, lon) => {
    try {
      const res = await api.get(`/government/centers?lat=${lat}&lon=${lon}`);
      setCenters(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-rose-200 bg-clip-text text-transparent">
          {t('nav.map')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Locate nearby Krishi Vigyan Kendras (KVK), Govt Agriculture Extension Offices, and certified seed/pesticide depots.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Leaflet Interactive Map */}
        <div className="lg:col-span-2 glass-card rounded-3xl overflow-hidden border border-slate-800 h-[450px] relative z-10">
          <MapContainer
            center={userPos}
            zoom={12}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {/* User GPS Marker */}
            <Marker position={userPos}>
              <Popup>
                <div className="text-xs font-bold">📍 Your Farm Location</div>
              </Popup>
            </Marker>

            {/* Nearby Agri Center Markers */}
            {centers.map((c) => (
              <Marker key={c.id} position={[c.lat, c.lon]}>
                <Popup>
                  <div className="p-1 space-y-1">
                    <div className="text-xs font-bold text-slate-900">{c.name}</div>
                    <div className="text-[11px] text-slate-600">{c.type} • {c.distance_km} km away</div>
                    <div className="text-[10px] text-emerald-700 font-semibold">{c.phone}</div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Directory List of Centers */}
        <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
          <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <span>Nearby Agriculture Centers ({centers.length})</span>
          </h3>

          <div className="space-y-3">
            {centers.map((c) => (
              <div key={c.id} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2 hover:border-emerald-500/40 transition-all">
                <div className="flex items-start justify-between">
                  <h4 className="text-sm font-bold text-slate-100">{c.name}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300">
                    {c.distance_km} km
                  </span>
                </div>
                <p className="text-xs text-slate-400">{c.address}</p>
                <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800/80">
                  <div className="flex items-center gap-1 text-slate-300 font-medium">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{c.phone}</span>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${c.lat},${c.lon}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-emerald-400 font-bold hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
