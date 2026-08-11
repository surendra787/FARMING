import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { 
  Droplets, 
  Wind, 
  CloudRain, 
  Thermometer, 
  ShieldCheck, 
  AlertOctagon, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Shield
} from 'lucide-react';
import { SpeechButton } from '../components/common/SpeechButton';

export const SmartSprayPage = () => {
  const { t } = useLanguage();
  const [diseaseName, setDiseaseName] = useState("Tomato Late Blight");
  const [spray, setSpray] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSprayRecommendation = async () => {
    setLoading(true);
    try {
      const res = await api.post('/spray/recommend', { disease_name: diseaseName });
      setSpray(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSprayRecommendation();
  }, []);

  const getVoiceText = () => {
    if (!spray) return "";
    return `Smart Spray Advisory Status: ${spray.status}. Headline: ${spray.headline}. Best Spray Time: ${spray.best_spray_time}. ${spray.rain_impact}. ${spray.wind_impact}.`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
          {t('spray.title')}
        </h1>
        <p className="text-sm text-slate-400">
          {t('spray.subtitle')}
        </p>
      </div>

      {/* Disease Input & Calculator Trigger */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-2/3">
          <label className="block text-xs font-semibold text-slate-300 mb-1">Target Crop / Disease</label>
          <input
            type="text"
            value={diseaseName}
            onChange={(e) => setDiseaseName(e.target.value)}
            placeholder="e.g. Rice Blast, Tomato Late Blight"
            className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <button
          onClick={fetchSprayRecommendation}
          disabled={loading}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform"
        >
          {loading ? 'Evaluating Weather...' : 'Recalculate Spray Matrix'}
        </button>
      </div>

      {/* Decision Output Card */}
      {spray && (
        <div className="space-y-6">
          
          <div className={`glass-card p-8 rounded-3xl border ${
            spray.status === 'SAFE TO SPRAY'
              ? 'border-emerald-500/40 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40'
              : 'border-amber-500/40 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40'
          } space-y-6`}>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg ${
                  spray.status === 'SAFE TO SPRAY'
                    ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/30'
                    : 'bg-amber-500 text-slate-950 shadow-amber-500/30'
                }`}>
                  {spray.status === 'SAFE TO SPRAY' ? <CheckCircle2 className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest font-extrabold text-slate-400">Spray Decision Status</div>
                  <h2 className={`text-3xl font-black ${
                    spray.status === 'SAFE TO SPRAY' ? 'text-emerald-400' : 'text-amber-400'
                  }`}>
                    {spray.status}
                  </h2>
                </div>
              </div>

              <SpeechButton text={getVoiceText()} />
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <div className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal-400" />
                <span>{spray.headline}</span>
              </div>
              <p className="text-xs text-slate-300">
                Recommended Spray Window: <span className="text-emerald-400 font-extrabold text-sm">{spray.best_spray_time}</span>
              </p>
            </div>

            {/* Impact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-bold">
                  <Wind className="w-4 h-4 text-cyan-400" /> Wind Drift Risk
                </div>
                <p className="text-xs text-slate-300 mt-1">{spray.wind_impact}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-bold">
                  <CloudRain className="w-4 h-4 text-teal-400" /> Rain Washout Risk
                </div>
                <p className="text-xs text-slate-300 mt-1">{spray.rain_impact}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-bold">
                  <Droplets className="w-4 h-4 text-blue-400" /> Leaf Absorption
                </div>
                <p className="text-xs text-slate-300 mt-1">{spray.humidity_impact}</p>
              </div>
            </div>

            {/* Safety & Dosage */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div>
                <span className="font-bold text-slate-200">Chemical Dilution Advice:</span> {spray.chemical_dosage_advice}
              </div>
              {spray.safety_gear_required && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold shrink-0">
                  <Shield className="w-4 h-4" />
                  <span>Wear Mask & Gloves</span>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
