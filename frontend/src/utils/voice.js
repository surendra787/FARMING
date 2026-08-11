export const speakText = (text, lang = 'en') => {
  if (!('speechSynthesis' in window)) {
    alert("Speech synthesis is not supported in your browser.");
    return;
  }

  window.speechSynthesis.cancel(); // Stop ongoing speech

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set language accent code
  if (lang === 'hi') {
    utterance.lang = 'hi-IN';
  } else if (lang === 'te') {
    utterance.lang = 'te-IN';
  } else {
    utterance.lang = 'en-US';
  }

  utterance.rate = 0.95; // Slightly calmer speech rate for farmers
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
};

export const stopSpeech = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};
