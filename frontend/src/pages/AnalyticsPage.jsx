import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { Activity, BarChart2, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

export const AnalyticsPage = () => {
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState(null);
  const [scans, setScans] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/disease/analytics'),
      api.get('/disease/history')
    ]).then(([aRes, sRes]) => {
      setAnalytics(aRes.data);
      setScans(sRes.data);
    }).catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-purple-200 bg-clip-text text-transparent">
          {t('nav.analytics')} & Diagnostic History
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Historical crop health metrics, recovery trends, and weekly scan logs.
        </p>
      </div>

      {/* Analytics Stat Cards */}
      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center">
            <div className="text-xs font-semibold text-slate-400">Total Leaf Scans</div>
            <div className="text-3xl font-black text-slate-100 mt-2">{analytics.total_scans}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-emerald-500/20 text-center">
            <div className="text-xs font-semibold text-emerald-400">Healthy Crops</div>
            <div className="text-3xl font-black text-emerald-300 mt-2">{analytics.healthy_crops}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-rose-500/20 text-center">
            <div className="text-xs font-semibold text-rose-400">Diseased Crops</div>
            <div className="text-3xl font-black text-rose-300 mt-2">{analytics.diseased_crops}</div>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-cyan-500/20 text-center">
            <div className="text-xs font-semibold text-cyan-400">Avg. Recovery</div>
            <div className="text-3xl font-black text-cyan-300 mt-2">{analytics.average_recovery_days} Days</div>
          </div>
        </div>
      )}

      {/* Weekly Activity Visualizer */}
      {analytics && (
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-emerald-400" />
            <span>Weekly Disease Scan Frequency</span>
          </h3>
          <div className="flex items-end justify-between h-40 pt-6 px-4 border-b border-slate-800">
            {analytics.weekly_activity.map((w, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 group">
                <div className="text-[10px] text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {w.scans}
                </div>
                <div
                  style={{ height: `${w.scans * 9}px` }}
                  className="w-8 sm:w-12 bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-lg group-hover:brightness-125 transition-all shadow-lg shadow-emerald-500/20"
                />
                <span className="text-xs text-slate-400 font-semibold">{w.day}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Scan Log Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-400" />
          <span>Complete Scan Log Timeline</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Crop</th>
                <th className="py-3 px-4">Diagnostic Name</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4">Confidence</th>
                <th className="py-3 px-4">Est. Recovery</th>
                <th className="py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {scans.map((s) => (
                <tr key={s.id} className="hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-slate-100">{s.crop_name}</td>
                  <td className="py-3 px-4">{s.disease_name}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      s.is_healthy ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {s.severity}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-emerald-400 font-semibold">{s.confidence}%</td>
                  <td className="py-3 px-4">{s.estimated_recovery_days} Days</td>
                  <td className="py-3 px-4 text-slate-500">{new Date(s.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
