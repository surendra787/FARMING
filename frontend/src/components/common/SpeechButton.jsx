import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { speakText, stopSpeech } from '../../utils/voice';
import { useLanguage } from '../../context/LanguageContext';

export const SpeechButton = ({ text, className = "" }) => {
  const { lang, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
    } else {
      speakText(text, lang);
      setIsPlaying(true);
      // Reset state after speaking timeout estimate
      const duration = Math.max(3000, text.length * 70);
      setTimeout(() => setIsPlaying(false), duration);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
        isPlaying
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
          : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
      } ${className}`}
      title={t('scan.voiceRead')}
    >
      {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      <span>{isPlaying ? 'Speaking...' : t('scan.voiceRead')}</span>
    </button>
  );
};
