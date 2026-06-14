"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Heart, Sparkles } from "lucide-react";

// ─── Add your 4 photos here ───────────────────────────────────────────────
const PHOTOS = [
  {
    src: "/images/photo-1.jpg",
    caption: "Some people walk into a room.\nYou change the whole atmosphere.",
    subtitle: "Scene I",
  },
  {
    src: "/images/photo-2.jpg",
    caption: "This smile?\nIt stays in my mind\nlong after the day ends.",
    subtitle: "Scene II",
  },
  {
    src: "/images/photo-3.jpg",
    caption: "Every version of you\nis my favourite version.",
    subtitle: "Scene III",
  },
  {
    src: "/images/photo-4.jpg",
    caption: "Beautiful isn't even\na big enough word for you.",
    subtitle: "Scene IV",
  },
];

const SCENES = [
  { id: "intro", duration: 7000 },
  { id: "countdown", duration: 4500 },
  { id: "photo-0", duration: 8000 },
  { id: "photo-1", duration: 8000 },
  { id: "photobook", duration: 9000 },
  { id: "photo-2", duration: 8000 },
  { id: "photo-3", duration: 8000 },
  { id: "montage", duration: 7000 },
  { id: "finale", duration: 12000 },
];

const HER_NAME = "Sayang";

export default function CinemaExperience() {
  const [started, setStarted] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const audioRef = useRef(null);

  const currentScene = SCENES[sceneIndex];
  const isFinale = currentScene?.id === "finale";

  const goNext = useCallback(() => {
    setSceneIndex((i) => Math.min(i + 1, SCENES.length - 1));
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setSceneIndex((i) => Math.max(i - 1, 0));
    setProgress(0);
  }, []);

  const begin = () => {
    setStarted(true);
    setIsPlaying(true);
    setTimeout(() => {
      setCurtainsOpen(true);
      if (audioRef.current) {
        audioRef.current.muted = isMuted;
        audioRef.current.play().catch(() => {});
      }
    }, 300);
  };

  // Auto-advance timer
  useEffect(() => {
    if (!started || !isPlaying || isFinale) return;

    const duration = currentScene.duration;
    const tick = 50;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (tick / duration) * 100;
        if (next >= 100) {
          setSceneIndex((i) => (i + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, tick);

    return () => clearInterval(interval);
  }, [started, isPlaying, sceneIndex, isFinale, currentScene]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying && started) audioRef.current.play().catch(() => {});
    else audioRef.current.pause();
  }, [isPlaying, started]);

  useEffect(() => {
    if (!started) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, goNext, goPrev]);

  return (
    <div
      className="relative w-full h-[100dvh] bg-theater overflow-hidden select-none"
      onClick={() => started && goNext()}
    >
      <audio ref={audioRef} src="/audio/birthday-song.mp3" loop />

      {/* Film grain + letterbox */}
      <div className="film-grain absolute inset-0 z-40 pointer-events-none" />
      {started && (
        <>
          <div className="letterbox-top" />
          <div className="letterbox-bottom" />
        </>
      )}

      {/* Theater curtains */}
      <AnimatePresence>
        {started && (
          <>
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: curtainsOpen ? "-102%" : 0 }}
              transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
              className="absolute inset-y-0 left-0 w-1/2 z-50 theater-curtain curtain-fold pointer-events-none"
            />
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: curtainsOpen ? "102%" : 0 }}
              transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
              className="absolute inset-y-0 right-0 w-1/2 z-50 theater-curtain curtain-fold pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      {/* Lobby / QR landing screen */}
      <AnimatePresence>
        {!started && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 z-[60] flex flex-col items-center justify-center bg-theater spotlight"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(112,20,32,0.15)_0%,transparent_65%)]" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center px-6 relative z-10"
            >
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="text-gold/60 text-[10px] font-mono tracking-[0.45em] uppercase mb-6"
              >
                ✦ Private Screening ✦
              </motion.p>

              <h1 className="font-serif italic text-cream text-4xl md:text-5xl font-black film-title mb-2">
                Tonight&apos;s Feature
              </h1>
              <p className="font-script text-gold text-3xl md:text-4xl mb-3">{HER_NAME}</p>
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-6" />
              <p className="text-cream/50 text-sm max-w-xs mx-auto leading-relaxed mb-10 font-sans">
                A film made just for you.<br />
                Find a quiet place, turn on your sound,<br />
                and press play.
              </p>

              <motion.button
                onClick={(e) => { e.stopPropagation(); begin(); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-3 mx-auto px-10 py-4 rounded-full border border-gold/30 bg-crimson/80 backdrop-blur-sm text-cream font-bold tracking-wide shadow-[0_0_40px_rgba(232,195,116,0.15)]"
              >
                <Play size={18} fill="currentColor" className="text-gold" />
                Begin Screening
              </motion.button>

              <p className="text-cream/25 text-[9px] font-mono tracking-widest mt-8 uppercase">
                Reserved seat • One viewer only
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main screen content */}
      {started && (
        <div className="absolute inset-0 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={sceneIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0"
            >
              {currentScene.id === "intro" && <IntroScene name={HER_NAME} />}
              {currentScene.id === "countdown" && <CountdownScene />}
              {currentScene.id.startsWith("photo-") && (
                <CinemaPhotoScene photo={PHOTOS[parseInt(currentScene.id.split("-")[1])]} />
              )}
              {currentScene.id === "photobook" && <PhotobookScene photos={PHOTOS.slice(0, 2)} />}
              {currentScene.id === "montage" && <MontageScene photos={PHOTOS} />}
              {currentScene.id === "finale" && <FinaleScene name={HER_NAME} />}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Controls HUD */}
      {started && (
        <div
          className="absolute bottom-0 inset-x-0 z-[45] px-5 pb-[calc(clamp(28px,8vh,72px)+12px)] pt-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pointer-events-auto max-w-lg mx-auto">
            <div className="flex gap-1 mb-3">
              {SCENES.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 rounded-full transition-all duration-500 ${
                    i === sceneIndex ? "bg-gold shadow-[0_0_6px_rgba(232,195,116,0.6)]" : i < sceneIndex ? "bg-cream/30" : "bg-cream/10"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <HudBtn onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                </HudBtn>
                <HudBtn onClick={() => {
                  if (audioRef.current) audioRef.current.muted = !isMuted;
                  setIsMuted(!isMuted);
                }}>
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </HudBtn>
              </div>

              <p className="text-[9px] font-mono text-cream/40 tracking-[0.25em] uppercase">
                {isFinale ? "The End" : `Reel ${sceneIndex + 1} / ${SCENES.length}`}
              </p>

              <p className="text-[9px] font-mono text-cream/30 tracking-wider">
                tap to skip →
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function HudBtn({ children, onClick }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className="p-2 rounded-full text-cream/60 hover:text-gold hover:bg-white/5 transition-colors"
    >
      {children}
    </button>
  );
}

function CinemaPhoto({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`bg-gradient-to-br from-crimson/30 to-theater-velvet flex items-center justify-center ${className}`}>
        <Heart size={48} className="text-gold/30" fill="currentColor" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   SCENES
   ═══════════════════════════════════════════════════════ */

function IntroScene({ name }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black">
      <div className="spotlight absolute inset-0" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="text-center px-8"
        style={{ animation: "flicker 4s infinite" }}
      >
        <p className="text-gold/50 text-[10px] font-mono tracking-[0.5em] uppercase mb-8">
          A Love Story In Four Frames
        </p>
        <h1 className="font-serif italic text-cream text-5xl md:text-7xl font-black film-title leading-tight mb-4">
          The Beauty<br />of {name}
        </h1>
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent mx-auto my-8" />
        <p className="text-cream/40 font-mono text-[10px] tracking-[0.35em] uppercase">
          Written & Directed with Love
        </p>
      </motion.div>
    </div>
  );
}

function CountdownScene() {
  const numbers = [3, 2, 1];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black">
      {numbers.map((n, i) => (
        <motion.span
          key={n}
          initial={{ opacity: 0, scale: 2 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [2, 1, 1, 0.5] }}
          transition={{ duration: 1.2, delay: i * 1.2, times: [0, 0.15, 0.85, 1] }}
          className="absolute font-serif text-gold text-8xl md:text-9xl font-black film-title"
        >
          {n}
        </motion.span>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ duration: 3.5, times: [0, 0.85, 1] }}
        className="absolute bottom-[20%] text-cream/30 font-mono text-[10px] tracking-[0.4em] uppercase"
      >
        Now Showing
      </motion.p>
    </div>
  );
}

function CinemaPhotoScene({ photo }) {
  return (
    <div className="absolute inset-0 bg-black overflow-hidden">
      {/* Ken Burns photo */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, x: "2%", y: "1%" }}
        animate={{ scale: 1, x: "-2%", y: "-1%" }}
        transition={{ duration: 8, ease: "linear" }}
      >
        <CinemaPhoto src={photo.src} alt="" className="w-full h-full" />
      </motion.div>

      <div className="absolute inset-0 photo-vignette pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

      {/* Caption overlay */}
      <div className="absolute inset-x-0 bottom-[18%] px-8 text-center z-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="text-gold/50 text-[9px] font-mono tracking-[0.4em] uppercase mb-4"
        >
          {photo.subtitle}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="font-script text-cream text-3xl md:text-4xl leading-relaxed whitespace-pre-line film-title"
        >
          {photo.caption}
        </motion.h2>
      </div>
    </div>
  );
}

function PhotobookScene({ photos }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#1a1208] px-4">
      <div className="absolute inset-0 spotlight opacity-50" />

      <motion.div
        initial={{ rotateY: -30, opacity: 0, scale: 0.9 }}
        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        className="relative w-full max-w-sm"
        style={{ perspective: "1000px" }}
      >
        <p className="text-gold/40 text-[9px] font-mono tracking-[0.4em] uppercase text-center mb-5">
          ✦ Our Photobook ✦
        </p>

        <div className="photobook-page rounded-sm p-5 pb-8 relative">
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/10 to-transparent rounded-l-sm" />

          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.4 }}
                className={`relative ${i === 0 ? "-rotate-2" : "rotate-2"}`}
              >
                <div className="bg-white p-1.5 pb-5 shadow-md">
                  <div className="aspect-[3/4] overflow-hidden">
                    <CinemaPhoto src={photo.src} alt="" className="w-full h-full" />
                  </div>
                  <p className="text-center font-script text-crimson/70 text-xs mt-2">
                    {i === 0 ? "my favourite view" : "always on my mind"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center font-serif italic text-crimson/50 text-xs mt-6"
          >
            Every page tells me the same thing — you are extraordinary.
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}

function MontageScene({ photos }) {
  return (
    <div className="absolute inset-0 bg-black overflow-hidden">
      <p className="absolute top-[16%] inset-x-0 text-center text-gold/40 text-[9px] font-mono tracking-[0.4em] uppercase z-20">
        Highlight Reel
      </p>

      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-1">
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.6, duration: 1 }}
            className="relative overflow-hidden"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <CinemaPhoto src={photo.src} alt="" className="w-full h-full" />
            </motion.div>
            <div className="absolute inset-0 bg-black/20" />
          </motion.div>
        ))}
      </div>

      <div className="absolute inset-0 photo-vignette pointer-events-none" />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-[20%] inset-x-0 text-center font-script text-cream text-2xl film-title"
      >
        Four photos. Infinite reasons to love you.
      </motion.p>
    </div>
  );
}

function FinaleScene({ name }) {
  return (
    <div className="absolute inset-0 bg-black flex items-end justify-center overflow-hidden">
      <div className="spotlight absolute inset-0" />

      <div className="relative z-10 w-full max-w-md px-8 pb-[22%] credits-scroll text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mb-6"
        >
          <Heart size={40} className="text-gold mx-auto" fill="currentColor" />
        </motion.div>

        <h2 className="font-serif italic text-cream text-4xl font-black film-title mb-2">
          Happy 24th Birthday
        </h2>
        <p className="font-script text-gold text-3xl mb-8">{name}</p>

        <div className="space-y-4 text-cream/50 font-serif text-sm leading-relaxed mb-10">
          <p>Thank you for being born.</p>
          <p>Thank you for every smile, every moment, every version of you.</p>
          <p className="italic text-cream/70">
            &ldquo;Jarak nggak bikin aku ngerasa jauh.<br />
            You grow up beautifully every single day.&rdquo;
          </p>
        </div>

        <div className="border-t border-cream/10 pt-6 space-y-1">
          <p className="text-[9px] font-mono text-cream/30 tracking-[0.3em] uppercase">Starring</p>
          <p className="font-script text-gold text-xl">{name}</p>
          <p className="text-[9px] font-mono text-cream/20 tracking-[0.3em] uppercase mt-4">Directed with love, always</p>
        </div>

        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-10 flex items-center justify-center gap-2 text-gold/50"
        >
          <Sparkles size={12} />
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase">The End</span>
          <Sparkles size={12} />
        </motion.div>
      </div>
    </div>
  );
}
