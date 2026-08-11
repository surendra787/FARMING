import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  Scan, 
  CloudRain, 
  Droplets, 
  Wind, 
  Thermometer, 
  MessageSquare, 
  MapPin, 
  FileText, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Activity
} from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [weather, setWeather] = useState(null);
  const [spray, setSpray] = useState(null);
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [wRes, sRes, dRes] = await Promise.all([
          api.get('/weather/current'),
          api.post('/spray/recommend', {}),
          api.get('/disease/history')
        ]);
        setWeather(wRes.data);
        setSpray(sRes.data);
        setScans(dRes.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      
      {/* Top Welcome Banner */}
      <div className="glass-card p-6 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Field Doctor Active • {user?.location || 'Ludhiana, Punjab'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-300 to-teal-100 bg-clip-text text-transparent">
            {t('dashboard.welcome')} {user?.full_name || 'Farmer'}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Farm Size: <span className="text-slate-200 font-medium">{user?.farm_size_acres || 12.5} Acres</span> • Primary Crop: <span className="text-slate-200 font-medium">{user?.crop_type || 'Wheat'}</span>
          </p>
        </div>

        <Link
          to="/scan"
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform flex items-center gap-2"
        >
          <Scan className="w-4 h-4 text-slate-950" />
          <span>New Leaf Scan</span>
        </Link>
      </div>

      {/* Main Grid: Weather & Spray Advisory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weather Card */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-teal-400" />
              <span>{t('dashboard.weatherOverview')}</span>
            </h3>
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              Live Feed
            </span>
          </div>

          {weather ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-extrabold text-slate-100">{weather.temperature}°C</div>
                  <div className="text-xs text-slate-400 font-medium">{weather.condition} • {weather.location}</div>
                </div>
                <div className="text-4xl">🌤️</div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center">
                <div className="p-2 bg-slate-900/60 rounded-xl">
                  <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                    <Droplets className="w-3 h-3 text-blue-400" /> Humidity
                  </div>
                  <div className="text-sm font-bold text-slate-200 mt-1">{weather.humidity}%</div>
                </div>
                <div className="p-2 bg-slate-900/60 rounded-xl">
                  <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                    <Wind className="w-3 h-3 text-cyan-400" /> Wind
                  </div>
                  <div className="text-sm font-bold text-slate-200 mt-1">{weather.wind_speed} km/h</div>
                </div>
                <div className="p-2 bg-slate-900/60 rounded-xl">
                  <div className="text-xs text-slate-400 flex items-center justify-center gap-1">
                    <CloudRain className="w-3 h-3 text-teal-400" /> Rain %
                  </div>
                  <div className="text-sm font-bold text-slate-200 mt-1">{weather.rain_probability}%</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-pulse space-y-3">
              <div className="h-8 bg-slate-800 rounded w-1/2"></div>
              <div className="h-16 bg-slate-800 rounded"></div>
            </div>
          )}
        </div>

        {/* Smart Spray Card */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 lg:col-span-2 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <Droplets className="w-5 h-5 text-emerald-400" />
              <span>Smart Spray Advisory Engine</span>
            </h3>
            {spray && (
              <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide border ${
                spray.status === 'SAFE TO SPRAY'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}>
                {spray.status}
              </span>
            )}
          </div>

          {spray ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="text-lg font-bold text-emerald-300 flex items-center gap-2">
                  {spray.status === 'SAFE TO SPRAY' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  <span>{spray.headline}</span>
                </div>
                <p className="text-xs text-slate-300">
                  Best Spray Time: <span className="text-emerald-400 font-semibold">{spray.best_spray_time}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300">
                  <span className="font-semibold text-slate-100">Wind Risk:</span> {spray.wind_impact}
                </div>
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300">
                  <span className="font-semibold text-slate-100">Rain Risk:</span> {spray.rain_impact}
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-pulse space-y-3">
              <div className="h-12 bg-slate-800 rounded"></div>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <Link to="/spray" className="text-xs font-bold text-emerald-400 hover:underline flex items-center gap-1">
              <span>View Full Spray Decision Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* Quick Action Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-200">{t('dashboard.quickActions')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Scan Crop", path: "/scan", icon: Scan, color: "text-emerald-400 bg-emerald-500/10" },
            { label: "Weather", path: "/weather", icon: CloudRain, color: "text-teal-400 bg-teal-500/10" },
            { label: "Smart Spray", path: "/spray", icon: Droplets, color: "text-cyan-400 bg-cyan-500/10" },
            { label: "AI Chatbot", path: "/chat", icon: MessageSquare, color: "text-purple-400 bg-purple-500/10" },
            { label: "Agri Maps", path: "/map", icon: MapPin, color: "text-rose-400 bg-rose-500/10" },
            { label: "Govt Schemes", path: "/schemes", icon: FileText, color: "text-amber-400 bg-amber-500/10" }
          ].map((item, idx) => {
            const IconC = item.icon;
            return (
              <Link
                key={idx}
                to={item.path}
                className="glass-card p-4 rounded-xl border border-slate-800 text-center flex flex-col items-center gap-2 hover:border-emerald-500/40 transition-all group"
              >
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <IconC className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-200">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Analyses Timeline */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span>{t('dashboard.recentScans')}</span>
          </h2>
          <Link to="/analytics" className="text-xs font-bold text-emerald-400 hover:underline">
            View Analytics
          </Link>
        </div>

        <div className="divide-y divide-slate-800">
          {scans.slice(0, 3).map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-800 shrink-0">
                  <img src={item.image_url || 'https://images.unsplash.com/photo-1592417817098-8f3d6eb1626d?auto=format&fit=crop&w=150&q=80'} alt={item.crop_name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-100">{item.disease_name}</div>
                  <div className="text-xs text-slate-400">{item.crop_name} • Recovery: {item.estimated_recovery_days} days</div>
                </div>
              </div>

              <div className="text-right">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  item.is_healthy
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}>
                  {item.confidence}% {item.severity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
