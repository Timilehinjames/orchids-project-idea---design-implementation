"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

// Photo URLs from the uploaded images
const PHOTOS = {
  rose: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/5fc3d681-c3bf-4367-9695-1017da45cfa1-resized-1770801248861.jpg?width=800&height=800&resize=contain",
  pink: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/d35b4d65-1450-4389-8f2a-8e2853ed2382-resized-1770801248922.jpg?width=800&height=800&resize=contain",
  ankara: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/401e1aec-a35c-4f92-a1ba-d491bdf0f7c1-1770801248600.JPG?width=800&height=800&resize=contain",
  orange: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/0ca7ae5d-d65a-470f-8aeb-8f99443ee5f6-1770801248852.JPG?width=800&height=800&resize=contain",
};

// ==================== FLOATING HEARTS ====================
function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; left: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute bottom-0 animate-float-up text-rose"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            animationIterationCount: "infinite",
          }}
        >
          &#10084;
        </div>
      ))}
    </div>
  );
}

// ==================== SPARKLES ====================
function Sparkles() {
  const [sparkles, setSparkles] = useState<{ id: number; left: number; top: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 4,
      size: Math.random() * 6 + 4,
    }));
    setSparkles(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute animate-sparkle text-yellow-300"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            fontSize: `${s.size}px`,
          }}
        >
          &#10022;
        </div>
      ))}
    </div>
  );
}

// ==================== TOGETHER COUNTER ====================
function TogetherCounter() {
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date("2024-01-01T00:00:00");
    const tick = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setElapsed({ days, hours, minutes, seconds });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-6">
      {[
        { label: "Days", value: elapsed.days },
        { label: "Hours", value: elapsed.hours },
        { label: "Minutes", value: elapsed.minutes },
        { label: "Seconds", value: elapsed.seconds },
      ].map((item) => (
        <div key={item.label} className="bg-white/60 backdrop-blur-sm rounded-2xl px-5 py-3 text-center shadow-md">
          <div className="text-2xl md:text-3xl font-bold text-accent-red font-[family-name:var(--font-playfair)]">
            {item.value}
          </div>
          <div className="text-xs text-rose-gold uppercase tracking-wider mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

// ==================== SECTION 1: LANDING ====================
function LandingSection({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-soft-pink via-cream to-soft-pink">
      <Sparkles />
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center z-20 px-6"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-rose-gold text-lg mb-4 font-[family-name:var(--font-poppins)]"
        >
          A special message for you...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-[family-name:var(--font-great-vibes)] text-accent-red mb-4"
        >
          Hi Ifemi-Ayinke
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-4xl mb-6 animate-pulse-heart"
        >
          &#10084;&#65039;
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-lg md:text-xl text-foreground/80 mb-8 font-light font-[family-name:var(--font-poppins)]"
        >
          I made something special just for you...
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(201, 24, 74, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="bg-gradient-to-r from-rose to-accent-red text-white px-10 py-4 rounded-full text-lg font-medium shadow-lg cursor-pointer font-[family-name:var(--font-poppins)] hover:shadow-xl transition-shadow"
        >
          Open My Heart &#10084;&#65039;
        </motion.button>
      </motion.div>
    </section>
  );
}

// ==================== SECTION 2: LOVE LETTER ====================
function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-cream to-soft-pink relative">
      <Sparkles />
      <div className="max-w-2xl w-full z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-12"
        >
          A Letter For You
        </motion.h2>

        {!isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              onClick={() => setIsOpen(true)}
              className="cursor-pointer bg-gradient-to-br from-rose/30 to-accent-red/20 p-12 rounded-3xl shadow-xl border border-rose/30 relative"
            >
              <div className="text-6xl text-center mb-4">&#128140;</div>
              <p className="text-center text-foreground/70 font-[family-name:var(--font-poppins)]">
                Tap to open your letter...
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border border-rose/20 relative"
            style={{
              backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(255,229,236,0.5))",
            }}
          >
            <div className="absolute top-4 right-6 text-3xl animate-gentle-float">&#127801;</div>

            <div className="font-[family-name:var(--font-poppins)] text-foreground/85 leading-relaxed space-y-4 text-base md:text-lg">
              <p className="text-2xl font-[family-name:var(--font-great-vibes)] text-accent-red mb-6">
                For You, My Love
              </p>

              <p>Hi my love,</p>

              <p>
                Before today begins, before the world gets loud and busy,
                I just want you to sit here for a moment and feel something simple...
              </p>

              <p className="font-medium text-accent-red">
                You are the best thing that has ever happened to me.
              </p>

              <p>
                Loving you has changed me in ways I never expected.
                You made my ordinary days feel special.
                You turned simple conversations into my favorite memories.
              </p>

              <p>
                Every time I think about how we started, I smile like a fool.
                Because somehow, out of all the people in the world...
                I found you. And you chose me.
              </p>

              <p>
                Your laugh is my favorite sound.
                Your smile is my peace.
                Your presence feels like home.
              </p>

              <p>
                If I had to live this life again,
                I would still search for you.
                I would still choose you.
                Every single time.
              </p>

              <p className="italic text-foreground/60">
                This little website is nothing compared to what you deserve...
                but it&apos;s my heart, written in code.
              </p>

              <p className="text-right text-2xl font-[family-name:var(--font-great-vibes)] text-accent-red mt-8">
                Forever yours, Clason &#10084;&#65039;
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ==================== SECTION 3: MEMORY TIMELINE ====================
const memories = [
  {
    date: "The day we first talked",
    photo: PHOTOS.ankara,
    caption: "I didn't know my life was about to change.",
  },
  {
    date: "Our first photo together",
    photo: PHOTOS.rose,
    caption: "Still my favorite memory.",
  },
  {
    date: "That special day",
    photo: PHOTOS.pink,
    caption: "That day you held my hand and everything felt right.",
  },
  {
    date: "Every moment with you",
    photo: PHOTOS.orange,
    caption: "Every moment with you feels like a blessing.",
  },
];

function MemoryTimeline() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-soft-pink to-cream relative">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-4"
      >
        Our Memory Timeline
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center text-foreground/60 mb-16 font-[family-name:var(--font-poppins)]"
      >
        Scroll through our journey together...
      </motion.p>

      <div className="max-w-4xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose to-accent-red hidden md:block" />

        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`flex flex-col md:flex-row items-center gap-6 mb-16 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Photo card */}
            <div className="md:w-1/2 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 2 : -2 }}
                className="bg-white p-3 rounded-2xl shadow-xl max-w-[300px] w-full"
                style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}
              >
                <div className="relative overflow-hidden rounded-xl aspect-[3/4]">
                  <img
                    src={memory.photo}
                    alt={memory.date}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-center text-sm text-foreground/60 mt-2 font-[family-name:var(--font-poppins)]">
                  &#128247; {memory.date}
                </p>
              </motion.div>
            </div>

            {/* Text */}
            <div className="md:w-1/2 text-center md:text-left">
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
                <p className="text-rose text-sm uppercase tracking-wider mb-2 font-[family-name:var(--font-poppins)]">
                  &#128197; {memory.date}
                </p>
                <p className="text-lg md:text-xl font-[family-name:var(--font-playfair)] text-foreground/80 italic">
                  &ldquo;{memory.caption}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ==================== SECTION 4: REASONS I LOVE YOU ====================
const reasons = [
  "Your smile",
  "Your kindness",
  "The way you support me",
  "Your laugh",
  "Your patience",
  "Your hugs",
  "Your voice",
  "Your honesty",
  "Your strength",
  "Your softness",
  "The way you care",
  "Your silly moments",
  "Your intelligence",
  "Your loyalty",
  "Your heart",
  "The way you understand me",
  "How safe I feel with you",
  "Our late night talks",
  "The memories we share",
  "Simply... you",
];

function ReasonsSection() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const revealHeart = (index: number) => {
    setRevealed((prev) => new Set(prev).add(index));
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-cream to-soft-pink relative overflow-hidden">
      <Sparkles />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-4 relative z-10"
      >
        Reasons I Love You
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center text-foreground/60 mb-12 font-[family-name:var(--font-poppins)] relative z-10"
      >
        Tap each heart to reveal...
      </motion.p>

      <div className="max-w-3xl mx-auto grid grid-cols-4 md:grid-cols-5 gap-4 relative z-10">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            className="flex flex-col items-center"
          >
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => revealHeart(index)}
              className={`text-3xl md:text-4xl cursor-pointer transition-all duration-300 ${
                revealed.has(index) ? "animate-pulse-heart" : "grayscale-[30%] hover:grayscale-0"
              }`}
            >
              {revealed.has(index) ? "&#10084;&#65039;" : "&#128156;"}
            </motion.button>

            <AnimatePresence>
              {revealed.has(index) && (
                <motion.p
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-center text-foreground/70 mt-2 font-[family-name:var(--font-poppins)]"
                >
                  {reason}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center mt-12 relative z-10"
      >
        <p className="text-foreground/50 text-sm font-[family-name:var(--font-poppins)]">
          {revealed.size} of {reasons.length} reasons revealed
        </p>
      </motion.div>
    </section>
  );
}

// ==================== SECTION 5: OUR STORIES ====================
const stories = [
  {
    title: "How We Met",
    icon: "&#128150;",
    content:
      "Some people believe in fate, others in luck. I believe that the universe conspired to bring us together. The moment our paths crossed, everything changed. It was like finding a piece of myself I never knew was missing.",
  },
  {
    title: "Our Funniest Day",
    icon: "&#128514;",
    content:
      "Remember that day we couldn't stop laughing? When everything went wrong but it didn't matter because we were together? Those are the moments I treasure most — the ones where we're just being ourselves.",
  },
  {
    title: "When I Knew I Loved You",
    icon: "&#10024;",
    content:
      "There wasn't a single moment — it was all the little things. The way you looked at me, the comfort of your silence, the warmth of your presence. One day I just knew: this is it. You're the one.",
  },
  {
    title: "Dreams For Our Future",
    icon: "&#127776;",
    content:
      "I dream of lazy mornings with you. Adventures to new places. Building a life filled with love, laughter, and countless memories. Whatever the future holds, I want to face it with you by my side.",
  },
];

function StoriesSection() {
  const [openStory, setOpenStory] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-soft-pink to-cream relative">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-4"
      >
        Our Stories
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center text-foreground/60 mb-12 font-[family-name:var(--font-poppins)]"
      >
        Tap to read each chapter of our love story...
      </motion.p>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {stories.map((story, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setOpenStory(openStory === index ? null : index)}
              className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg cursor-pointer border border-rose/20 transition-all"
            >
              <div className="text-3xl mb-3" dangerouslySetInnerHTML={{ __html: story.icon }} />
              <h3 className="text-xl font-[family-name:var(--font-playfair)] text-foreground/90 font-semibold mb-2">
                {story.title}
              </h3>

              <AnimatePresence>
                {openStory === index ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-foreground/70 leading-relaxed font-[family-name:var(--font-poppins)] text-sm mt-3">
                      {story.content}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-rose text-sm font-[family-name:var(--font-poppins)]">
                    Tap to read...
                  </p>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ==================== SECTION 6: PHOTO GALLERY ====================
function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null);

  const allPhotos = [PHOTOS.rose, PHOTOS.pink, PHOTOS.ankara, PHOTOS.orange];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-cream to-soft-pink relative">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-12"
      >
        Our Gallery
      </motion.h2>

      <div className="max-w-4xl mx-auto grid grid-cols-2 gap-4">
        {allPhotos.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            onClick={() => setSelected(photo)}
            className="cursor-pointer"
          >
            <div className="bg-white p-2 rounded-xl shadow-lg" style={{ transform: `rotate(${(index % 2 === 0 ? -3 : 3)}deg)` }}>
              <div className="overflow-hidden rounded-lg aspect-square">
                <img src={photo} alt={`Memory ${index + 1}`} className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.img
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              src={selected}
              alt="Memory"
              className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ==================== SECTION 7: HIDDEN SURPRISES ====================
function HiddenSurprises() {
  const [missYouClicked, setMissYouClicked] = useState(false);
  const [loveCount, setLoveCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const popupMessages = [
    "I love you more than pizza... and that's saying something!",
    "You make my heart do a happy dance!",
    "If love were a currency, I'd be the richest person alive!",
    "You're my favorite notification!",
    "My heart skips a beat... and then tries to breakdance!",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setShowPopup(true);
        setTimeout(() => setShowPopup(false), 3000);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-soft-pink to-cream relative overflow-hidden">
      <Sparkles />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-[family-name:var(--font-great-vibes)] text-accent-red text-center mb-12 relative z-10"
      >
        Hidden Surprises
      </motion.h2>

      <div className="max-w-2xl mx-auto space-y-8 relative z-10">
        {/* Miss you button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMissYouClicked(true)}
            className="bg-gradient-to-r from-rose to-accent-red text-white px-8 py-4 rounded-full text-lg shadow-lg cursor-pointer font-[family-name:var(--font-poppins)]"
          >
            Click if you miss me &#128149;
          </motion.button>

          <AnimatePresence>
            {missYouClicked && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-6 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg"
              >
                <p className="text-2xl font-[family-name:var(--font-great-vibes)] text-accent-red">
                  I miss you more! Always and forever &#128156;
                </p>
                <p className="text-foreground/60 mt-2 text-sm font-[family-name:var(--font-poppins)]">
                  Even when we&apos;re apart, you&apos;re always in my heart.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Love counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg"
        >
          <p className="text-foreground/70 mb-4 font-[family-name:var(--font-poppins)]">
            Tap the heart to send love:
          </p>
          <motion.button
            whileTap={{ scale: 1.5 }}
            onClick={() => setLoveCount((c) => c + 1)}
            className="text-6xl cursor-pointer animate-pulse-heart"
          >
            &#10084;&#65039;
          </motion.button>
          <p className="mt-4 text-rose text-lg font-[family-name:var(--font-poppins)]">
            {loveCount > 0 ? `${loveCount} love${loveCount > 1 ? "s" : ""} sent!` : "Send your first love!"}
          </p>
        </motion.div>

        {/* Together counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xl font-[family-name:var(--font-playfair)] text-foreground/80 mb-2">
            We&apos;ve been together for
          </p>
          <TogetherCounter />
        </motion.div>
      </div>

      {/* Random love popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed bottom-24 left-1/2 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl z-50 max-w-xs"
          >
            <p className="text-sm text-foreground/80 font-[family-name:var(--font-poppins)]">
              &#128149; {popupMessages[Math.floor(Math.random() * popupMessages.length)]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ==================== SECTION 8: FINAL MESSAGE ====================
function FinalSection() {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = useCallback(() => {
    setAccepted(true);

    // Fire confetti
    const duration = 5000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#FF8FA3", "#C9184A", "#FFE5EC", "#ff6b81"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#FF8FA3", "#C9184A", "#FFE5EC", "#ff6b81"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-cream via-soft-pink to-rose/30 relative overflow-hidden">
      <FloatingHearts />
      <Sparkles />

      <div className="text-center z-20 max-w-2xl">
        {!accepted ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="text-7xl mb-8"
            >
              &#127801;
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-great-vibes)] text-accent-red mb-6">
              You are my favorite person
            </h2>

            <p className="text-xl md:text-2xl font-[family-name:var(--font-playfair)] text-foreground/70 mb-4 italic">
              My home. My forever.
            </p>

            <div className="my-10 space-y-3 text-foreground/70 font-[family-name:var(--font-poppins)]">
              <p>No matter where life takes us, I want you beside me.</p>
              <p>Not just today. Not just tomorrow.</p>
              <p className="font-semibold text-accent-red text-lg">But always.</p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="text-2xl font-[family-name:var(--font-great-vibes)] text-foreground/80 mb-8"
            >
              Will you keep loving me forever?
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.1, boxShadow: "0 15px 50px rgba(201, 24, 74, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAccept}
              className="bg-gradient-to-r from-accent-red to-rose text-white px-12 py-5 rounded-full text-xl font-medium shadow-xl cursor-pointer font-[family-name:var(--font-poppins)]"
            >
              Yes, forever &#10084;&#65039;
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
          >
            <div className="text-8xl mb-8 animate-pulse-heart">&#10084;&#65039;</div>

            <h2 className="text-5xl md:text-7xl font-[family-name:var(--font-great-vibes)] text-accent-red mb-6">
              I Love You!
            </h2>

            <p className="text-xl text-foreground/70 font-[family-name:var(--font-poppins)] mb-8">
              Today, tomorrow, and every day after that.
            </p>

            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-xl">
              <p className="text-lg font-[family-name:var(--font-playfair)] text-foreground/80 italic">
                &ldquo;In all the world, there is no heart for me like yours.
                In all the world, there is no love for you like mine.&rdquo;
              </p>
              <p className="text-right text-rose-gold mt-4 font-[family-name:var(--font-poppins)] text-sm">
                — Maya Angelou
              </p>
            </div>

            <p className="mt-8 text-3xl font-[family-name:var(--font-great-vibes)] text-accent-red">
              Forever and always, Clason &#127801;
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ==================== MUSIC BUTTON ====================
function MusicButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Using a royalty-free romantic piano piece
    audioRef.current = new Audio(
      "https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3?filename=romantic-piano-violin-129790.mp3"
    );
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button onClick={toggleMusic} className="music-btn" aria-label="Toggle music">
      {isPlaying ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  );
}

// ==================== MAIN PAGE ====================
export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <main className="relative">
      {!started ? (
        <LandingSection onOpen={() => setStarted(true)} />
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>
          <LoveLetterSection />
          <MemoryTimeline />
          <ReasonsSection />
          <StoriesSection />
          <GallerySection />
          <HiddenSurprises />
          <FinalSection />
          <MusicButton />
        </motion.div>
      )}
    </main>
  );
}
