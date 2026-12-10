
import { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowRight, Award, Camera, ChevronLeft, ChevronRight,
  Code2, Coffee, Flower2, Sparkles, Star
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import "./index.css";

// Only these two exact name spellings unlock Screen 7.
const SPECIAL_NAMES = ["simlamirch", "Simlamirch"];
const SPECIAL_PHOTO = "/images/special-person.jpeg";

const memories = Array.from({ length: 10 }, (_, index) => ({
  src: `/images/memory-${index + 1}.webp`,
}));

function Welcome({ onOpen }) {
  return (
    <motion.main className="welcome-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="decor decor-star star-one"><Star /></div>
      <div className="decor decor-star star-two"><Sparkles /></div>
      <div className="decor decor-flower flower-one"><Flower2 /></div>
      <div className="decor decor-flower flower-two"><Flower2 /></div>
      <div className="decor decor-code code-one">&lt;/&gt;</div>
      <div className="decor decor-code code-two">{"{ }"}</div>
      <div className="decor decor-code code-three">0101</div>

      <div className="welcome-content">
        <motion.div className="top-label" initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <Sparkles size={15} /> A LITTLE SURPRISE FOR YOU <Sparkles size={15} />
        </motion.div>

        <motion.h1 initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
          Dear <span>Achievers,</span>
        </motion.h1>

        <p className="welcome-subtitle">
          Every great journey deserves a little celebration.
        </p>

        <motion.div className="envelope-area" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, type: "spring" }}>
          <motion.div className="envelope" animate={{ y: [0, -8, 0], rotate: [0, 1, 0, -1, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            <div className="envelope-back" />
            <div className="letter-peek">
              <span>To The Achiever</span>
              <Code2 size={22} />
            </div>
            <div className="envelope-body" />
            <div className="envelope-flap" />
            <div className="envelope-seal"><Code2 size={25} /></div>
          </motion.div>
          <div className="envelope-shadow" />
        </motion.div>

        <div className="welcome-message">
          <p>Made with friendship, memories &amp; a little bit of code.</p>
          <span className="tiny-code">{"< friendship.exe />"}</span>
        </div>

        <motion.button className="open-button" onClick={onOpen} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.96 }}>
          Open Your Surprise <ArrowRight size={18} />
        </motion.button>

        <p className="footer-note">✦ A special little gift for an unforgettable team ✦</p>
      </div>
    </motion.main>
  );
}

function NameEntry({ onBack, onContinue }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const cleanName = name.trim();

    if (!cleanName) {
      setError("Please enter your name to continue.");
      return;
    }

    const isSpecial = SPECIAL_NAMES.includes(cleanName);
    onContinue(cleanName, isSpecial);
  }

  return (
    <main className="name-screen">
      <motion.div className="name-card" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={16} /> Go back
        </button>

        <Code2 size={38} />
        <p className="terminal-label">IDENTITY CHECK // 001</p>
        <h2>Before we begin...</h2>
        <p>Tell us your name, achiever.</p>

        <form onSubmit={submit}>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="Enter your name..."
            autoFocus
          />

          {error && <p className="form-error">{error}</p>}

          <button className="open-button" type="submit">
            Continue <ArrowRight size={18} />
          </button>
        </form>

        <p className="name-hint">
          Your name helps us make this little surprise personal.
        </p>
      </motion.div>
    </main>
  );
}

function LetterOpening({ visitorName, onContinue, onBack }) {
  const [finished, setFinished] = useState(false);

  return (
    <motion.main className="letter-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="desk-laptop">
        <div className="laptop-screen">
          <span>const team = "The Achiever";</span>
          <span>console.log("Dream big!");</span>
          <span>&lt;/&gt; coding memories</span>
        </div>
        <div className="laptop-keyboard" />
      </div>

      <div className="desk-flower"><Flower2 size={60} /></div>
      <div className="desk-mug"><Coffee size={38} /><span>&lt;/&gt;</span></div>
      <div className="desk-sticky">The<br />Achiever<span>────────</span></div>
      <div className="desk-pen" />
      <div className="desk-notebook">{"{ }"}</div>
      <div className="desk-star star-a"><Star /></div>
      <div className="desk-star star-b"><Star /></div>
      <div className="desk-sparkle sparkle-a"><Sparkles /></div>

      <div className="letter-scene">
        <div className="letter-envelope">
          <div className="letter-envelope-back" />

          <motion.div
            className="sliding-letter"
            initial={{ y: 100, opacity: 0.3 }}
            animate={{ y: -105, opacity: 1 }}
            transition={{ delay: 0.5, duration: 2, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => setFinished(true)}
          >
            <div className="paper-border">
              <Star className="paper-star" size={19} />
              <p className="letter-to">To The Achiever</p>
              <div className="letter-underline" />
              <p className="letter-preview">A little surprise is waiting<br />for you...</p>
              <span className="letter-signature">Made with friendship ✦</span>
            </div>
          </motion.div>

          <div className="letter-envelope-front">
            <div className="envelope-left-fold" />
            <div className="envelope-right-fold" />
            <div className="envelope-bottom-fold" />
            <div className="wax-seal"><Code2 size={40} /></div>
            <Flower2 className="envelope-flower" size={42} />
          </div>
        </div>
        <div className="letter-shadow" />
      </div>

      <p className="sliding-caption">Sliding out your letter... <span>•••</span></p>

      <AnimatePresence>
        {finished && (
          <motion.div className="letter-continue" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <p>A little message for {visitorName} awaits.</p>
            <button className="open-button" onClick={onContinue}>
              Read Your Letter <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="letter-back-link" onClick={onBack}>
        <ArrowLeft size={15} /> Back
      </button>
    </motion.main>
  );
}

function MemorySlideshow({ visitorName, onBack, onContinue }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % memories.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const previous = () =>
    setActiveIndex((current) => (current - 1 + memories.length) % memories.length);

  const next = () =>
    setActiveIndex((current) => (current + 1) % memories.length);

  return (
    <main className="memory-screen">
      <div className="screen-code memory-code">{"< memories />"}</div>
      <div className="memory-flower"><Flower2 size={52} /></div>

      <header className="memory-header">
        <span className="section-label"><Camera size={15} /> OUR MEMORY BOX</span>
        <h1>Moments <em>Worth Keeping</em></h1>
        <p>
          Hey {visitorName}, every picture tells a story.<br />
          Here are a few memories from The Achiever's journey.
        </p>
      </header>

      <div className="memory-slideshow">
        <button className="slide-arrow slide-prev" onClick={previous} aria-label="Previous photo">
          <ChevronLeft />
        </button>

        <div className="slide-frame">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={memories[activeIndex].src}
              alt={`The Achiever memory ${activeIndex + 1}`}
              initial={{ opacity: 0, x: 28, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -28, scale: 0.98 }}
              transition={{ duration: 0.45 }}
            />
          </AnimatePresence>
        </div>

        <button className="slide-arrow slide-next" onClick={next} aria-label="Next photo">
          <ChevronRight />
        </button>

        <div className="slide-dots">
          {memories.map((photo, index) => (
            <button
              key={photo.src}
              className={activeIndex === index ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        <p className="slide-counter">
          {String(activeIndex + 1).padStart(2, "0")} / {memories.length}
        </p>
      </div>

      <p className="memory-footnote">
        <Sparkles size={15} /> Every memory is a piece of our story. <Sparkles size={15} />
      </p>

      <div className="screen-navigation">
        <button className="secondary-button" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <button className="primary-button" onClick={onContinue}>
          Continue <ArrowRight size={16} />
        </button>
      </div>
    </main>
  );
}

function AppreciationMessage({ visitorName, onBack, onContinue }) {
  return (
    <main className="appreciation-screen">
      <Star className="appreciation-deco deco-star" size={30} />
      <div className="appreciation-deco deco-code">{"{ teamwork: true }"}</div>
      <Flower2 className="appreciation-deco deco-flower" size={48} />

      <div className="appreciation-content">
        <span className="appreciation-label">
          <Sparkles size={14} /> A NOTE FROM THE HEART <Sparkles size={14} />
        </span>

        <h1>
          Some journeys are special<br />
          <em>because of the people.</em>
        </h1>

        <p className="appreciation-subtitle">
          A little appreciation for {visitorName} and the entire team.
        </p>

        <article className="appreciation-card">
          <div className="card-top-decoration">
            <Sparkles size={18} /> For The Achiever <Sparkles size={18} />
          </div>

          <div className="appreciation-divider" />

          <h2>To an incredible team,</h2>

          <p>
            Every great achievement begins with an idea, but it takes a team
            of passionate people to turn that idea into reality.
          </p>

          <p>
            Thank you for the late discussions, the creative ideas, the
            problem-solving, the laughter, and the determination you brought
            to every challenge. Each of you added something meaningful to
            this journey.
          </p>

          <p>
            Beyond the project, what matters most are the memories we created,
            the lessons we learned, and the bond we built along the way.
            No matter where the next journey takes us, this chapter will
            always be worth remembering.
          </p>

          <p>
            Keep believing in your ideas, keep learning, and keep building
            things that make a difference. The best is still ahead of you.
          </p>

          <div className="appreciation-signature">
            <span>With gratitude and warm wishes,</span>
            <strong>A Friend</strong>
          </div>

          <span className="card-corner-code">{"</>"}</span>
        </article>

        <p className="appreciation-footer">
          The memories may become moments in the past, but the impact stays with us.
        </p>

        <div className="appreciation-buttons">
          <button className="secondary-button" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <button className="primary-button" onClick={onContinue}>
            Continue <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </main>
  );
}

function TrophyCelebration({ onBack, onContinue }) {
  useEffect(() => {
    const end = Date.now() + 1800;
    const colors = ["#b99bd5", "#f0c987", "#e8b8c8", "#a9c9aa"];

    const timer = window.setInterval(() => {
      if (Date.now() > end) return window.clearInterval(timer);

      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });

      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
    }, 180);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.main className="trophy-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="trophy-decoration trophy-code">{"< achievement.unlocked />"}</div>

      <motion.div
        className="trophy-star trophy-star-one"
        animate={{ y: [0, -14, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Star size={30} />
      </motion.div>

      <motion.div
        className="trophy-star trophy-star-two"
        animate={{ y: [0, 12, 0], rotate: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Sparkles size={34} />
      </motion.div>

      <motion.div
        className="trophy-flower"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <Flower2 size={45} />
      </motion.div>

      <div className="trophy-content">
        <motion.div
          className="trophy-top-label"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles size={17} /> ACHIEVEMENT UNLOCKED <Sparkles size={17} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
        >
          A Moment Worth <span>Celebrating!</span>
        </motion.h1>

        <p className="trophy-subtitle">
          For the dreams you chased, the challenges you faced, and everything
          you achieved together.
        </p>

        <div className="trophy-stage">
          <motion.div
            className="trophy-glow"
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <motion.div
            className="trophy-icon"
            initial={{ opacity: 0, scale: 0.3, y: 70 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6 },
              scale: { type: "spring", stiffness: 120, damping: 10 },
              y: { delay: 0.8, duration: 3, repeat: Infinity },
            }}
          >
            <Award size={150} strokeWidth={1.5} />
          </motion.div>

          <motion.div
            className="trophy-platform"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          />

          <div className="trophy-platform-base" />
        </div>

        <motion.div
          className="achievement-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="achievement-icon"><Star size={22} /></div>
          <h2>To The Achiever</h2>

          <p>
            Your biggest achievement isn't just what you have built. It's
            the teamwork, courage, creativity, and determination that
            brought you this far.
          </p>

          <strong>Keep achieving. Keep inspiring. Keep shining!</strong>
        </motion.div>

        <p className="trophy-bottom-note">
          {"</>"} Every great team deserves its moment of glory.
        </p>

        <div className="trophy-buttons">
          <button className="secondary-button" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>

          <button className="primary-button" onClick={onContinue}>
            Continue the Journey <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.main>
  );
}

// SCREEN 7 - SPECIAL PERSON MOONLIGHT PAGE
function MoonlightPage({ visitorName, onBack, onContinue }) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <motion.main className="moonlight-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="moonlight-sky-glow" />

      <motion.div
        className="moon-orb"
        animate={{ y: [0, -9, 0], scale: [1, 1.025, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="moon-crater crater-one" />
        <div className="moon-crater crater-two" />
        <div className="moon-crater crater-three" />
      </motion.div>

      <div className="moon-star moon-star-one">✦</div>
      <div className="moon-star moon-star-two">✧</div>
      <div className="moon-star moon-star-three">✦</div>
      <div className="moon-star moon-star-four">✧</div>
      <div className="moon-star moon-star-five">✦</div>

      <motion.div
        className="moon-sparkle sparkle-one"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        ✧
      </motion.div>

      <motion.div
        className="moon-sparkle sparkle-two"
        animate={{ opacity: [1, 0.35, 1], y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        ✦
      </motion.div>

      <div className="moonlight-content">
        <motion.div
          className="moonlight-eyebrow"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span>✧</span> A LITTLE NOTE UNDER THE MOON <span>✧</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          For you, <em>{visitorName}</em>
        </motion.h1>

        <p className="moonlight-intro">
          Some people make ordinary moments feel a little more magical.
        </p>

        <div className="moonlight-layout">
          <motion.div
            className="moonlight-photo-frame"
            initial={{ opacity: 0, rotate: -5, y: 25 }}
            animate={{ opacity: 1, rotate: -2, y: 0 }}
            transition={{ delay: 0.25, type: "spring" }}
          >
            {!photoFailed ? (
              <img
                src={SPECIAL_PHOTO}
                alt={`A special photograph of ${visitorName}`}
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div className="photo-placeholder">
                <span>✧</span>
                <p>Add her photo here</p>
                <small>public/images/special-person.jpeg</small>
              </div>
            )}
          </motion.div>

          <motion.article
            className="moonlight-letter"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="letter-moon-mark">☾</div>

            <p className="moonlight-greeting">To that one person,</p>

            <p>
              Just like the moon, you have your own beautiful way of making
              things brighter. Your presence adds a little warmth to ordinary
              days, and your kindness makes memories even more special.
            </p>

            <p>
              pta nai tumhe pasand aaya hoga ya nai maybe aa jaye aur sorry
              simlamirch likhne ke liye tumhe nai pasand na ye name par
              unique name ke liye karna pada ho sake to maaf kar dena please.
            </p>

            <p className="moonlight-closing">Thankyou <span>🌙</span></p>
            <div className="moonlight-signature">— A Stranger</div>
          </motion.article>
        </div>

        <div className="moonlight-navigation">
          <button className="secondary-button" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>

          <button className="primary-button" onClick={onContinue}>
            Continue <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="moonlight-flower flower-left">✿</div>
      <div className="moonlight-flower flower-right">❀</div>
    </motion.main>
  );
}

// SCREEN 9 - FINAL ROOFTOP ENDING
function RooftopEnding() {
  return (
    <motion.main
      className="rooftop-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="rooftop-sky-glow" />

      <div className="rooftop-moon">
        <div className="rooftop-moon-crater crater-one" />
        <div className="rooftop-moon-crater crater-two" />
        <div className="rooftop-moon-crater crater-three" />
      </div>

      <div className="rooftop-stars">
        {Array.from({ length: 35 }, (_, index) => (
          <span
            key={index}
            className={`rooftop-star star-${index % 5}`}
            style={{
              left: `${(index * 37 + 7) % 100}%`,
              top: `${(index * 23 + 5) % 65}%`,
              animationDelay: `${(index % 7) * 0.4}s`,
            }}
          >
            {index % 3 === 0 ? "✦" : "·"}
          </span>
        ))}
      </div>

      <div className="rooftop-content">
        <motion.span
          className="rooftop-eyebrow"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          ✦ THE END OF ONE CHAPTER, THE START OF MANY ✦
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          To The <span>Achiever</span>
        </motion.h1>

        <motion.p
          className="rooftop-message"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <br />
          Keep coding, keep dreaming, and keep achieving!
        </motion.p>

        <motion.div
          className="rooftop-scene"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <div className="rooftop-city">
            <div className="city-building building-one">
              <i /><i /><i /><i /><i /><i />
            </div>
            <div className="city-building building-two">
              <i /><i /><i /><i /><i /><i /><i /><i />
            </div>
            <div className="city-building building-three">
              <i /><i /><i /><i /><i /><i />
            </div>
            <div className="city-building building-four">
              <i /><i /><i /><i /><i /><i /><i />
            </div>
            <div className="city-building building-five">
              <i /><i /><i /><i /><i />
            </div>
          </div>

          <div className="rooftop-ledge" />

          <div className="rooftop-team">
            {/* Three boys */}
            <div className="team-person boy boy-one">
              <div className="person-head" />
              <div className="person-body" />
              <div className="person-leg leg-left" />
              <div className="person-leg leg-right" />
            </div>

            <div className="team-person boy boy-two">
              <div className="person-head" />
              <div className="person-body" />
              <div className="person-leg leg-left" />
              <div className="person-leg leg-right" />
            </div>

            {/* Two girls seated together */}
            <div className="team-person girl girl-one">
              <div className="person-head" />
              <div className="person-hair" />
              <div className="person-body" />
              <div className="person-leg leg-left" />
              <div className="person-leg leg-right" />
            </div>

            <div className="team-person girl girl-two">
              <div className="person-head" />
              <div className="person-hair" />
              <div className="person-body" />
              <div className="person-leg leg-left" />
              <div className="person-leg leg-right" />
            </div>

            <div className="team-person boy boy-three">
              <div className="person-head" />
              <div className="person-body" />
              <div className="person-leg leg-left" />
              <div className="person-leg leg-right" />
            </div>
          </div>
        </motion.div>

        <motion.p
          className="rooftop-signoff"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Made with friendship, memories &amp; a little bit of code.
        </motion.p>

        <motion.div
          className="rooftop-team-name"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.3 }}
        >
          THE ACHIEVER <span>✦</span>
        </motion.div>
      </div>
    </motion.main>
  );
}

// MAIN APP - SCREEN NAVIGATION
export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [visitorName, setVisitorName] = useState("");
  const [isSpecialVisitor, setIsSpecialVisitor] = useState(false);

  const screens = {
    welcome: (
      <Welcome onOpen={() => setScreen("name")} />
    ),

    name: (
      <NameEntry
        onBack={() => setScreen("welcome")}
        onContinue={(name, special) => {
          setVisitorName(name);
          setIsSpecialVisitor(special);
          setScreen("letter");
        }}
      />
    ),

    letter: (
      <LetterOpening
        visitorName={visitorName}
        onBack={() => setScreen("name")}
        onContinue={() => setScreen("gallery")}
      />
    ),

    gallery: (
      <MemorySlideshow
        visitorName={visitorName}
        onBack={() => setScreen("letter")}
        onContinue={() => setScreen("appreciation")}
      />
    ),

    appreciation: (
      <AppreciationMessage
        visitorName={visitorName}
        onBack={() => setScreen("gallery")}
        onContinue={() => setScreen("trophy")}
      />
    ),

    trophy: (
      <TrophyCelebration
        onBack={() => setScreen("appreciation")}
        onContinue={() =>
          setScreen(isSpecialVisitor ? "special-note" : "final")
        }
      />
    ),

    "special-note": (
      <MoonlightPage
        visitorName={visitorName}
        onBack={() => setScreen("trophy")}
        onContinue={() => setScreen("final")}
      />
    ),

    final: <RooftopEnding />,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        className="screen-shell"
        initial={{ opacity: 0, x: 22 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -22 }}
        transition={{ duration: 0.3 }}
      >
        {screens[screen]}
      </motion.div>
    </AnimatePresence>
  );
}
