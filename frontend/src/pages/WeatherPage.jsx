import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  CloudRain, 
  Droplets, 
  Wind, 
  Sun, 
  Compass, 
  Gauge, 
  MapPin,
  AlertCircle
} from 'lucide-react';

export const WeatherPage = () => {
  const { t } = useLanguage();
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    api.get('/weather/current')
      .then(res => setWeather(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-200 bg-clip-text text-transparent">
            {t('nav.weather')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time GPS micro-climate parameters & hourly rainfall predictions.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400">
          <MapPin className="w-4 h-4" />
          <span>{weather?.location || 'Ludhiana, Punjab'}</span>
        </div>
      </div>

      {/* Current Main Weather Card */}
      {weather && (
        <div className="glass-card p-8 rounded-3xl border border-emerald-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Current Temperature</div>
            <div className="text-6xl font-black text-slate-100 mt-2">{weather.temperature}°C</div>
            <div className="text-sm font-semibold text-slate-300 mt-1">{weather.condition}</div>
            
            <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Sun className="w-4 h-4 text-amber-400" /> UV Index: <span className="text-slate-200 font-bold">{weather.uv_index}</span>
              </div>
              <div className="flex items-center gap-1">
                <Gauge className="w-4 h-4 text-cyan-400" /> Pressure: <span className="text-slate-200 font-bold">{weather.pressure} hPa</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-blue-400" /> Humidity
              </div>
              <div className="text-2xl font-bold text-slate-100">{weather.humidity}%</div>
              <div className="text-[10px] text-slate-500">Optimal leaf transpiration</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Wind className="w-4 h-4 text-cyan-400" /> Wind Speed
              </div>
              <div className="text-2xl font-bold text-slate-100">{weather.wind_speed} km/h</div>
              <div className="text-[10px] text-slate-500">Gentle breeze</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <CloudRain className="w-4 h-4 text-teal-400" /> Rain Prob.
              </div>
              <div className="text-2xl font-bold text-slate-100">{weather.rain_probability}%</div>
              <div className="text-[10px] text-slate-500">Low precipitation risk</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-purple-400" /> Wind Dir
              </div>
              <div className="text-2xl font-bold text-slate-100">NE (45°)</div>
              <div className="text-[10px] text-slate-500">North-East moisture wind</div>
            </div>
          </div>
        </div>
      )}

      {/* Hourly Forecast Slider Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-200">Today's Hourly Micro-Forecast</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {weather?.forecast_hourly?.map((h, idx) => (
            <div key={idx} className="glass-card p-4 rounded-2xl border border-slate-800 text-center space-y-2 hover:border-emerald-500/40 transition-all">
              <div className="text-xs font-semibold text-slate-400">{h.time}</div>
              <div className="text-xl font-extrabold text-slate-100">{h.temp}°C</div>
              <div className="text-xs text-teal-400 font-bold">{h.rain_prob}% Rain</div>
              <div className="text-[11px] text-slate-400">{h.wind_speed} km/h</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
