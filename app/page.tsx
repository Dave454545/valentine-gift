"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
// @ts-ignore
import confetti from 'canvas-confetti';
import { 
  Heart, MapPin, Music, Camera, Lock, Play, Pause, 
  ChevronRight, ChevronLeft, ShieldCheck, Flower, 
  Terminal, Sparkles, X, Fingerprint, Mail
} from 'lucide-react';

// --- CONFIGURATION ---
const PHOTOS = [
  { url: "/photos/1.jpeg", caption: "Le début de notre belle histoire..." },
  { url: "/photos/2.jpg", caption: "Ton sourire, ma plus belle vue." },
  { url: "/photos/3.jpg", caption: "Chaque moment à tes côtés est précieux." },
  { url: "/photos/4.jpg", caption: "Complices comme jamais." },
  { url: "/photos/5.jpg", caption: "Regarder dans la même direction." },
  { url: "/photos/6.jpg", caption: "Toulouse - Casa : l'amour n'a pas de frontières." },
  { url: "/photos/7.jpg", caption: "Ton bonheur fait le mien." },
  { url: "/photos/8.jpg", caption: "Main dans la main, peu importe la distance." },
  { url: "/photos/9.jpg", caption: "Nos souvenirs sont mes trésors." },
  { url: "/photos/10.jpg", caption: "Hâte de te retrouver." },
  { url: "/photos/11.jpg", caption: "Une soirée inoubliable." },
  { url: "/photos/12.jpg", caption: "Toi & Moi, tout simplement." },
  { url: "/photos/13.jpg", caption: "Mon rayon de soleil." },
  { url: "/photos/14.jpg", caption: "L'élégance et la complicité." },
  { url: "/photos/15.jpg", caption: "Le temps s'arrête quand on est ensemble." },
  { url: "/photos/16.jpeg", caption: "Bientôt de nouveaux chapitres..." },
  { url: "/photos/17.jpeg", caption: "Ma Valentine pour toujours." },
  { url: "/photos/18.jpeg", caption: "Je t'aime plus que tout." },
];

const NO_PHRASES = ["Non", "Tu es sûre ?", "Vraiment ?", "Réfléchis bien...", "Impossible !", "Essaie encore", "Je suis trop rapide", "Mon cœur est tenace", "Jamais !", "Nope ❤️"];

export default function App() {
  const [step, setStep] = useState('intro'); // intro, map, question, basket, vocal, album, secret, flowers, letter
  
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-rose-500/30 overflow-hidden relative">
      {/* Background Animé Global */}
      <BackgroundParticles />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/20 via-neutral-950 to-neutral-950 -z-10" />

      <AnimatePresence mode="wait">
        {step === 'intro' && <IntroSection onComplete={() => setStep('map')} />}
        {step === 'map' && <MapSection onNext={() => setStep('question')} />}
        {step === 'question' && <QuestionSection onYes={() => setStep('basket')} />}
        {step === 'basket' && <BasketSection onSelect={(s) => setStep(s)} />}
        {step === 'vocal' && <VocalSection onBack={() => setStep('basket')} />}
        {step === 'album' && <AlbumSection onBack={() => setStep('basket')} />}
        {step === 'secret' && <SecretSection onBack={() => setStep('basket')} />}
        {step === 'flowers' && <FlowerSection onBack={() => setStep('basket')} />}
        {step === 'letter' && <LetterSection onBack={() => setStep('basket')} />}
      </AnimatePresence>
      
      <div className="fixed bottom-4 left-0 right-0 text-center pointer-events-none z-0 opacity-30">
        <p className="text-[9px] font-mono uppercase tracking-[0.5em]">Made with ❤️ for My Mine • 2026</p>
      </div>
    </div>
  );
}

// --- 1. INTRO CINÉMATIQUE ---
function IntroSection({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      key="intro"
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
    >
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <Fingerprint className="w-16 h-16 text-rose-500 animate-pulse" />
        <div className="font-mono text-sm text-rose-500/80">
          <Typewriter text="INITIALISATION DU PROTOCOLE..." speed={50} />
        </div>
        <motion.div 
          initial={{ width: 0 }} animate={{ width: 200 }} 
          transition={{ delay: 1.5, duration: 2, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-rose-900 via-rose-500 to-rose-900 rounded-full"
        />
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}
          className="text-xs text-neutral-500 tracking-[0.5em] uppercase mt-4"
        >
          Connexion Toulouse ⇄ Casablanca
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

// --- 2. MAP 3D AMÉLIORÉE ---
function MapSection({ onNext }: { onNext: () => void }) {
  const distanceCount = useMotionValue(1500);
  const roundedDistance = useTransform(distanceCount, Math.round);

  useEffect(() => {
    const controls = animate(distanceCount, 0, { duration: 3.5, ease: "circOut", delay: 1 });
    return controls.stop;
  }, []);

  return (
    <motion.div 
      key="map"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen p-4 relative z-10"
    >
      <motion.div 
        initial={{ rotateX: 45, opacity: 0, y: 100 }}
        animate={{ rotateX: 0, opacity: 1, y: 0 }}
        transition={{ duration: 1.5, type: "spring" }}
        style={{ perspective: 1000 }}
        className="w-full max-w-4xl"
      >
        <div className="relative bg-neutral-900/40 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:30px_30px]" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-20">
            <CityNode name="TOULOUSE" sub="43.604° N" delay={0.2} color="text-blue-400" bg="bg-blue-500/20" />
            
            <div className="flex-1 w-full h-32 relative hidden md:block">
              <svg className="w-full h-full overflow-visible">
                <path d="M 20 60 Q 180 -20 340 60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="6 6" />
                <motion.circle 
                  r="4" fill="#f43f5e"
                  animate={{ offsetDistance: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ offsetPath: "path('M 20 60 Q 180 -20 340 60')" }}
                />
                <motion.g
                  animate={{ offsetDistance: ["0%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ offsetPath: "path('M 20 60 Q 180 -20 340 60')" }}
                >
                  <text y="-15" x="-10" fontSize="20">❤️</text>
                </motion.g>
              </svg>
            </div>
            
            <CityNode name="CASABLANCA" sub="❤️" delay={0.6} color="text-rose-500" bg="bg-rose-500/20" pulse />
          </div>

          <div className="md:hidden w-1 h-20 bg-gradient-to-b from-blue-500/20 to-rose-500/20 mx-auto my-4 w-[1px]" />

          <div className="text-center mt-12 relative z-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
              className="text-3xl md:text-5xl font-black italic bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-white to-rose-300"
            >
              Distance: <motion.span className="text-rose-500 tabular-nums">{roundedDistance}</motion.span> km
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
              className="text-neutral-400 mt-4 max-w-lg mx-auto leading-relaxed"
            >
              "Mon code a traversé l'océan pour te retrouver."
            </motion.p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="flex justify-center mt-8"
        >
          <button 
            onClick={onNext}
            className="group relative px-8 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">COMMENCER LA MISSION <ChevronRight className="w-4 h-4" /></span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-rose-600 opacity-0 group-hover:opacity-20 transition-opacity" />
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function CityNode({ name, sub, delay, color, bg, pulse = false }: any) {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay, type: "spring" }}
      className="flex flex-col items-center"
    >
      <div className={`p-5 rounded-3xl ${bg} border border-white/10 backdrop-blur-md mb-4 relative ${pulse ? 'shadow-[0_0_30px_rgba(244,63,94,0.4)]' : ''}`}>
        <MapPin className={`w-8 h-8 ${color} ${pulse ? 'animate-bounce' : ''}`} />
        {pulse && <div className="absolute inset-0 rounded-3xl border border-rose-500 animate-ping opacity-20" />}
      </div>
      <h3 className="font-black text-xl tracking-tighter">{name}</h3>
      <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{sub}</p>
    </motion.div>
  );
}

// --- 3. QUESTION AVEC IA "NON" ---
function QuestionSection({ onYes }: { onYes: () => void }) {
  const [noBtnState, setNoBtnState] = useState({ x: 0, y: 0, textIndex: 0 });

  const moveButton = () => {
    // Calcul pour utiliser une grande partie de l'écran mais garder le bouton visible
    const width = typeof window !== 'undefined' ? window.innerWidth : 800;
    const height = typeof window !== 'undefined' ? window.innerHeight : 600;
    
    // On augmente la zone de fuite pour rendre le bouton plus difficile à attraper
    const margin = 50; // Marge réduite pour qu'il aille plus près des bords
    const maxMoveX = (width / 2) - margin;
    const maxMoveY = (height / 2) - margin;

    const x = Math.random() * (maxMoveX * 2) - maxMoveX;
    const y = Math.random() * (maxMoveY * 2) - maxMoveY;
    
    const nextIndex = (noBtnState.textIndex + 1) % NO_PHRASES.length;
    setNoBtnState({ x, y, textIndex: nextIndex });
  };

  return (
    <motion.div 
      key="question"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative z-20"
    >
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
        <Heart className="w-24 h-24 text-rose-600 fill-rose-600/20 mb-8 drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]" />
      </motion.div>
      
      <h2 className="text-4xl md:text-6xl font-black mb-12 max-w-4xl leading-tight">
        Veux-tu être ma Valentine, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-600">Annagreter</span> ?
      </h2>
      
      <div className="flex flex-col md:flex-row gap-6 items-center w-full max-w-md relative h-40 justify-center">
        <button 
          onClick={() => {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
            onYes();
          }}
          className="w-full md:w-1/2 py-5 bg-green-500 hover:bg-green-400 text-white font-black text-xl rounded-2xl shadow-xl transition-transform hover:scale-105 active:scale-95 z-20"
        >
          OUI ! ❤️
        </button>
        
        <motion.button
          animate={{ x: noBtnState.x, y: noBtnState.y }}
          // Transition très rapide pour l'effet de fuite immédiat
          transition={{ type: "spring", stiffness: 500, damping: 15 }}
          onMouseEnter={moveButton}
          onClick={moveButton} // Pour mobile
          className="w-full md:w-1/2 py-5 bg-neutral-800 border border-neutral-700 text-neutral-400 font-bold text-xl rounded-2xl absolute md:relative z-10"
        >
          {NO_PHRASES[noBtnState.textIndex]}
        </motion.button>
      </div>
      <p className="mt-8 text-neutral-600 text-xs font-mono">Taux de compatibilité : 100%</p>
    </motion.div>
  );
}

// --- 4. PANIER CADEAUX ---
function BasketSection({ onSelect }: { onSelect: (s: string) => void }) {
  return (
    <motion.div 
      key="basket"
      initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }}
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      <h2 className="text-4xl font-black mb-12 text-center">Ton Panier 🎁</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-8">
        <BasketCard 
          icon={<Music className="w-8 h-8" />} 
          title="Vocal" 
          sub="Écoute ma voix" 
          color="bg-blue-500" 
          onClick={() => onSelect('vocal')} 
        />
        <BasketCard 
          icon={<Camera className="w-8 h-8" />} 
          title="Album" 
          sub="Nos souvenirs" 
          color="bg-rose-500" 
          onClick={() => onSelect('album')} 
        />
        <BasketCard 
          icon={<Lock className="w-8 h-8" />} 
          title="Secret" 
          sub="Accès restreint" 
          color="bg-purple-500" 
          onClick={() => onSelect('secret')} 
        />
      </div>

      {/* BOUTON LETTRE FINALE */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSelect('letter')}
        className="w-full max-w-md mx-auto py-6 bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl font-black text-xl shadow-2xl flex items-center justify-center gap-3 border border-white/20"
      >
        <Mail className="w-6 h-6" /> UNE DERNIÈRE CHOSE...
      </motion.button>

      <button onClick={() => onSelect('flowers')} className="mt-8 flex items-center gap-2 text-rose-400 hover:text-white transition text-sm uppercase tracking-widest font-bold opacity-50">
        <Sparkles className="w-4 h-4" /> Surprise Bonus
      </button>
    </motion.div>
  );
}

function BasketCard({ icon, title, sub, color, onClick }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative overflow-hidden bg-neutral-900 border border-white/10 p-8 rounded-[2rem] cursor-pointer group"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity`} />
      <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-1">{title}</h3>
      <p className="text-neutral-500 font-medium">{sub}</p>
      <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-50 group-hover:opacity-100 transition-opacity text-white">
        Ouvrir <ChevronRight className="w-3 h-3" />
      </div>
    </motion.div>
  );
}

// --- 5. ALBUM 3D TILT ---
function AlbumSection({ onBack }: { onBack: () => void }) {
  const [index, setIndex] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
    >
      <button onClick={onBack} className="absolute top-8 left-8 p-3 bg-white/10 rounded-full hover:bg-white/20">
        <X />
      </button>

      <motion.div 
        key={index}
        style={{ rotateX, rotateY, perspective: 1000 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring" }}
        className="relative bg-white p-4 pb-16 shadow-2xl rounded-sm max-w-sm w-full"
      >
        <div className="aspect-[3/4] overflow-hidden bg-neutral-100 relative">
          <img src={PHOTOS[index].url} className="w-full h-full object-contain" alt="souvenir" />
        </div>
        <p className="absolute bottom-6 left-0 right-0 text-center font-serif text-neutral-800 text-lg italic px-4">
          {PHOTOS[index].caption}
        </p>
      </motion.div>

      <div className="flex gap-8 mt-8">
        <button onClick={() => setIndex((i) => (i - 1 + PHOTOS.length) % PHOTOS.length)} className="p-4 bg-white/10 rounded-full hover:bg-white/20"><ChevronLeft /></button>
        <button onClick={() => setIndex((i) => (i + 1) % PHOTOS.length)} className="p-4 bg-white/10 rounded-full hover:bg-white/20"><ChevronRight /></button>
      </div>
    </motion.div>
  );
}

// --- 6. VOCAL AVEC VISUALISEUR ---
function VocalSection({ onBack }: { onBack: () => void }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = () => {
    if(!audioRef.current) return;
    if(playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-md bg-neutral-900 border border-white/5 rounded-[3rem] p-12 text-center relative overflow-hidden">
        {/* Visualizer Effect */}
        <div className="flex justify-center items-end gap-1 h-32 mb-8">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 bg-rose-500 rounded-full"
              animate={{ height: playing ? [10, Math.random() * 80 + 20, 10] : 10 }}
              transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
            />
          ))}
        </div>

        <h3 className="text-2xl font-black mb-2 uppercase">Message Vocal</h3>
        <p className="text-neutral-500 mb-12 text-sm font-mono">Toulouse → Casablanca</p>

        <button onClick={toggle} className="w-20 h-20 mx-auto bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition shadow-2xl">
          {playing ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
        </button>

        <audio ref={audioRef} src="/vocal.mp3" onEnded={() => setPlaying(false)} />
        
        <button onClick={onBack} className="mt-12 text-xs uppercase tracking-widest text-neutral-500 hover:text-white transition">Retour</button>
      </div>
    </div>
  );
}

// --- 7. SECRET TERMINAL ---
function SecretSection({ onBack }: { onBack: () => void }) {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 font-mono">
      <div className="w-full max-w-lg border border-green-500/30 bg-black p-8 rounded-xl shadow-[0_0_50px_rgba(34,197,94,0.1)] relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-green-500/50" />
        <div className="flex items-center gap-2 mb-8 text-green-500">
          <Terminal className="w-5 h-5" />
          <span className="text-xs uppercase tracking-widest">Secure_Shell_v2.0</span>
        </div>

        {!unlocked ? (
          <>
            <p className="text-green-500 mb-4">{'>'} Entrez la clé de déchiffrement :</p>
            <input 
              type="text" 
              maxLength={4}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if(e.target.value === "2311") {
                  setUnlocked(true);
                  confetti();
                }
              }}
              className="w-full bg-transparent border-b border-green-500/50 text-3xl text-green-500 focus:outline-none py-2 tracking-[1em] text-center"
            />
            <p className="mt-4 text-[10px] text-green-500/50">{'>'} Indice : Anniversaire (JJMM)</p>
          </>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-green-500 leading-relaxed text-lg mb-6">
              {'>'} ACCÈS AUTORISÉ.<br/><br/>
              "Peu importe les 1500km, tu es ma seule faille critique. Je t'aime à l'infini."<br/>
              - David
            </p>
            <button onClick={onBack} className="text-xs bg-green-500/10 text-green-500 px-4 py-2 rounded hover:bg-green-500/20">FERMER SESSION</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// --- 8. LA LETTRE D'AMOUR (NEW) ---
function LetterSection({ onBack }: { onBack: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-50 bg-neutral-900 flex flex-col items-center justify-center p-6 overflow-y-auto"
    >
      <div className="max-w-xl w-full bg-white text-neutral-900 p-8 md:p-12 rounded-xl shadow-2xl relative my-8">
        {/* Timbre décoratif */}
        <div className="absolute top-6 right-6 w-16 h-20 border-2 border-rose-300 rounded flex items-center justify-center rotate-3 opacity-50">
          <Heart className="text-rose-300 w-8 h-8" />
        </div>

        <h2 className="font-serif text-3xl mb-8 text-rose-600">À ma "My Mine",</h2>
        
        <div className="font-serif text-lg leading-relaxed space-y-4 opacity-80">
          <p>
            Annagreter,
          </p>
          <p>
            En cette Saint-Valentin, même si des kilomètres nous séparent entre Toulouse et Casablanca, je voulais te dire à quel point tu comptes pour moi.
          </p>
          <p>
            Tu n'es pas seulement ma copine, tu es "My Mine". Celle qui fait battre mon cœur plus vite, même à distance. Chaque jour passé loin de toi me rappelle à quel point chaque moment avec toi est précieux.
          </p>
          <p>
            J'ai hâte de te retrouver, de te serrer dans mes bras et de ne plus avoir besoin de ce code pour te dire que je t'aime.
          </p>
          <p className="font-bold pt-4 text-rose-600">
            Joyeuse Saint-Valentin, mon amour.
          </p>
        </div>

        <div className="mt-12 text-right font-handwriting text-xl">
          <p>Ton David</p>
        </div>
      </div>
      
      <button onClick={onBack} className="mb-8 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-bold uppercase tracking-widest transition">
        Refermer la lettre
      </button>
    </motion.div>
  );
}

// --- 9. FLEURS ---
function FlowerSection({ onBack }: { onBack: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-rose-950/90 backdrop-blur-3xl flex flex-col items-center justify-center text-center p-6"
    >
      <motion.div 
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }} 
        transition={{ duration: 4, repeat: Infinity }}
        className="text-[150px] mb-8 drop-shadow-2xl"
      >
        💐
      </motion.div>
      <h2 className="text-5xl font-black mb-6">Pour Toi.</h2>
      <p className="text-xl text-rose-200 mb-12">Un bouquet qui ne fane jamais.</p>
      <button onClick={onBack} className="px-10 py-4 bg-white text-rose-900 font-bold rounded-full hover:scale-105 transition">Merci ❤️</button>
    </motion.div>
  );
}

// --- UTILITAIRES ---
function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose-500/10 text-xl"
          initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
          animate={{ y: [null, Math.random() * -100], opacity: [0, 1, 0] }}
          transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear" }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}

function Typewriter({ text, speed = 50 }: { text: string, speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayed(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayed}</span>;
}