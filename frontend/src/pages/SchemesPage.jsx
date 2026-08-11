import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { ShieldCheck, ExternalLink, Search, CheckCircle, Award } from 'lucide-react';

export const SchemesPage = () => {
  const { t } = useLanguage();
  const [schemes, setSchemes] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get('/government/schemes')
      .then(res => setSchemes(res.data))
      .catch(err => console.error(err));
  }, []);

  const filtered = schemes.filter(s => {
    const matchesCat = category === "All" || s.category === category;
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-amber-200 bg-clip-text text-transparent">
          {t('schemes.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          {t('schemes.subtitle')} Direct official portal application guides.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {["All", "Subsidy", "Insurance", "Infrastructure"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                category === cat
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search scheme name..."
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-100 focus:border-emerald-500 focus:outline-none"
          />
        </div>

      </div>

      {/* Scheme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-all">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {item.category} • {item.benefit_amount}
                </span>
                <span className="text-[10px] text-slate-400">{item.provider}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-100">{item.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>

              <div className="pt-2 border-t border-slate-800/80 space-y-1">
                <div className="text-xs font-semibold text-slate-200">{t('schemes.eligibility')}:</div>
                <ul className="text-xs text-slate-400 space-y-1">
                  {item.eligibility.map((el, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={item.apply_url}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-xl bg-slate-900 border border-emerald-500/30 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <span>{t('schemes.applyNow')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>

    </div>
  );
};
