import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sprout, 
  Scan, 
  CloudRain, 
  Droplets, 
  MessageSquare, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Scan,
      title: "Gemini Vision AI Disease Doctor",
      desc: "Upload crop leaf photos to get instant AI diagnostics, organic vs chemical treatment plans, and exact dosages.",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Droplets,
      title: "Smart Spray Advisory System",
      desc: "Multi-variate weather algorithm synthesizing wind speed, rain forecast, and humidity to determine optimal spray timing.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: CloudRain,
      title: "Hyper-Local Weather Forecast",
      desc: "Real-time micro-climate weather updates with hourly rain probability, humidity, and UV index monitoring.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: MessageSquare,
      title: "Multilingual Voice Chatbot",
      desc: "Ask any agricultural question in simple language (English, Hindi, Telugu) with instant voice speech output.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: MapPin,
      title: "Agri Centers & KVK Locator",
      desc: "Interactive Leaflet map finding nearby Krishi Vigyan Kendras, government offices, and certified seed depots.",
      color: "from-rose-500 to-pink-500"
    },
    {
      icon: ShieldCheck,
      title: "Government Schemes & Loans",
      desc: "Direct access to PM-KISAN, crop insurance (PMFBY), micro-irrigation subsidies, and low-interest loans.",
      color: "from-teal-500 to-emerald-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        
        {/* Glow backdrop effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/15 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-teal-500/10 blur-3xl rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold backdrop-blur-xl">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Hackathon Winner Edition • Gemini Vision Powered</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-100 bg-clip-text text-transparent">
              {t('hero.title')}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/scan"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 hover:scale-105 transition-all flex items-center justify-center gap-3 group"
            >
              <Scan className="w-5 h-5 text-slate-950" />
              <span>{t('hero.scanCta')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-950" />
            </Link>

            <Link
              to="/chat"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-300 font-semibold text-base hover:bg-slate-800 transition-all flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>{t('hero.chatCta')}</span>
            </Link>
          </div>

          {/* Trust Metrics */}
          <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-emerald-400">95.4%</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.stat1')}</div>
            </div>
            <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-teal-400">&lt; 3 Sec</div>
              <div className="text-xs text-slate-400 mt-1">Instant Vision Scan</div>
            </div>
            <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
              <div className="text-3xl font-black text-cyan-400">100+</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.stat3')}</div>
            </div>
          </div>

        </motion.div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
            Complete Agricultural Ecosystem
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Engineered with deep learning models, live satellite weather feeds, and multilingual accessibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => {
            const IconComp = feat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 border border-slate-800 hover:border-emerald-500/40 relative group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Banner / CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/40 text-center relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
              Ready to Protect Your Crops with AI?
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
              Join thousands of progressive farmers using KrishiAI for disease diagnosis and weather resilience.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
            >
              <span>Go to Farmer Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
