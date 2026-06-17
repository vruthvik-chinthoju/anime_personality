import { useRef } from 'react';
import { motion } from 'framer-motion';
import html2canvas from 'html2canvas';
import { Share2, Download, RefreshCcw } from 'lucide-react';

export default function ResultView({ choices }) {
  const cardRef = useRef(null);

  // 1. Calculate Personality Logic
  const getPersonality = () => {
    const counts = {};
    choices.forEach(char => {
      counts[char.type] = (counts[char.type] || 0) + 1;
    });

    // Find the most frequent type
    const topType = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    
    // Custom descriptions for the "Premium" feel
    const descriptions = {
      "The Eccentric Genius": "You are drawn to unpredictable brilliance. You value wit and mystery over raw power.",
      "The Bold Rebel": "You admire those who break the rules. Your taste is defined by independence and fire.",
      "The Stoic Ace": "You value discipline and quiet strength. You prefer characters who let their actions speak.",
      "The Loyal Protector": "You have a heart for devotion. You're attracted to characters who would sacrifice everything for others."
    };

    return { title: topType, desc: descriptions[topType] || "A unique blend of complexity." };
  };

  const personality = getPersonality();

  // 2. The Capture Function (Instagram Story)
  const downloadImage = async () => {
    const element = cardRef.current;
    const canvas = await html2canvas(element, {
      backgroundColor: '#050505',
      scale: 3, // High quality for Retina displays
    });
    const data = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = data;
    link.download = 'my-anime-vibe.png';
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center py-10 px-4">
      {/* 📸 This is the part that gets screenshotted */}
      <div 
        ref={cardRef}
        className="relative w-full max-w-[360px] aspect-[9/16] bg-[#0a0a0a] border border-white/10 rounded-[2rem] overflow-hidden p-8 flex flex-col items-center justify-between shadow-2xl"
      >
        {/* Background Decorative Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-cyan-600/20 blur-[100px] rounded-full" />

        <div className="relative z-10 text-center w-full">
          <p className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-4 font-bold">Soulmate Analysis</p>
          <h2 className="text-4xl font-black italic text-white leading-tight mb-2">
            {personality.title}
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-6" />
          <p className="text-neutral-400 text-sm leading-relaxed px-4">
            {personality.desc}
          </p>
        </div>

        {/* Small selection grid on the card */}
        <div className="relative z-10 grid grid-cols-4 gap-2 w-full mt-4 opacity-60">
          {choices.slice(0, 8).map((c, i) => (
            <div key={i} className="aspect-square bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-[10px]">
              {c.name.split(' ')[0]}
            </div>
          ))}
        </div>

        <div className="relative z-10 w-full text-center border-t border-white/5 pt-6 mt-4">
          <p className="text-[10px] text-neutral-600 tracking-widest uppercase">My Anime Vibe • 2026 Edition</p>
        </div>
      </div>

      {/* 🛠️ Action Buttons */}
      <div className="flex gap-4 mt-8">
        <button 
          onClick={downloadImage}
          className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
        >
          <Download size={18} /> Save for Story
        </button>
        <button 
          onClick={() => window.location.reload()}
          className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10"
        >
          <RefreshCcw size={20} color="white" />
        </button>
      </div>
    </div>
  );
}