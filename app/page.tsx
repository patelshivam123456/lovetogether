"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Gift, Heart, MapPin, RotateCcw, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FloatingHearts } from "./components/FloatingHearts";
import { loveConfig } from "./data/config";
import { quizQuestions } from "./data/quizData";
import { replayQuizQuestions } from "./data/replayQuizData";

type Screen = "location" | "welcome" | "quiz" | "loading" | "result";

const loveLetter = `My Dearest Divya ❤️,

I don't know how to explain how special you are to me. Every little moment with you becomes a beautiful memory that I want to keep forever.

You are not just a part of my life; you make my life more beautiful.

Sometimes we may disagree, sometimes we may fight, and sometimes we may not understand each other perfectly. But one thing will always remain the same: you are incredibly special to me.

I don't need a perfect love story. I just want a lifetime of little moments, silly fights, endless laughter, beautiful memories, and countless reasons to smile with you.

Thank you for being you.

Forever my favorite person.

With lots of love,
Your Shivam ❤️`;

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [screen, setScreen] = useState<Screen>("location");
  const [locationStatus, setLocationStatus] = useState("");
  const [locationUnlocked, setLocationUnlocked] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [quizRound, setQuizRound] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState("Counting all your correct answers... ❤️");
  const [muted, setMuted] = useState(false);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [photoMissing, setPhotoMissing] = useState(false);
  const [specialDays, setSpecialDays] = useState(0);
  const audioRef = useRef<AudioContext | null>(null);

  const activeQuestions = quizRound === 0 ? quizQuestions : replayQuizQuestions;
  const currentQuestion = activeQuestions[questionIndex];

  useEffect(() => {
    setSpecialDays(Math.max(0, Math.floor((new Date().getTime() - new Date(loveConfig.specialDate).getTime()) / 86400000)));
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (reduceMotion || window.innerWidth < 768) return;
      const particle = document.createElement("span");
      particle.className = "cursor-heart";
      particle.textContent = "♥";
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      document.body.appendChild(particle);
      window.setTimeout(() => particle.remove(), 700);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion]);

  useEffect(() => {
    if (screen !== "loading") return;
    setLoadingProgress(0);
    const messages = ["Counting all your correct answers... ❤️", "Checking our love compatibility... 💕", "Collecting beautiful memories... 🌹", "Preparing something special for you...", "Almost there, my love..."];
    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + 2);
      setLoadingProgress(value);
      setLoadingMessage(messages[Math.min(4, Math.floor(value / 21))]);
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setScreen("result"), 550);
      }
    }, 70);
    return () => window.clearInterval(timer);
  }, [screen]);

  const playTone = (kind: "tap" | "success" | "soft") => {
    if (muted) return;
    try {
      const context = audioRef.current ?? new AudioContext();
      audioRef.current = context;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = kind === "success" ? 523.25 : kind === "soft" ? 392 : 440;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.35);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.36);
    } catch {
      // Sound is optional and never blocks the experience.
    }
  };

  const unlockLocation = () => {
    playTone("soft");
    setLocationLoading(true);
    if (!navigator.geolocation) {
      setLocationUnlocked(false);
      setLocationStatus("Location is required to enter this surprise ❤️");
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => { setLocationUnlocked(true); setLocationStatus("Your location has been unlocked! 💕"); setLocationLoading(false); },
      () => { setLocationUnlocked(false); setLocationStatus("Location permission is required to enter this surprise ❤️"); setLocationLoading(false); },
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 },
    );
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || submitted) return;
    const nextAnswers = [...answers];
    nextAnswers[questionIndex] = selectedAnswer;
    setAnswers(nextAnswers);
    setSubmitted(true);
    playTone(selectedAnswer === currentQuestion.correctAnswer ? "success" : "tap");
  };

  const nextQuestion = () => {
    playTone("tap");
    if (questionIndex === activeQuestions.length - 1) {
      const total = answers.filter((answer, index) => answer === activeQuestions[index].correctAnswer).length;
      setScore(total);
      setScreen("loading");
      return;
    }
    setQuestionIndex((value) => value + 1);
    setSelectedAnswer(null);
    setSubmitted(false);
  };

  const restart = () => {
    playTone("tap");
    const nextRound = quizRound === 0 ? 1 : 0;
    const nextQuestions = nextRound === 0 ? quizQuestions : replayQuizQuestions;
    setQuizRound(nextRound);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers(Array(nextQuestions.length).fill(null));
    setSubmitted(false);
    setScore(0);
    setScreen("quiz");
  };

  const isCorrect = selectedAnswer === currentQuestion?.correctAnswer;

  return (
    <main className="romantic-shell">
      <FloatingHearts />
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      <button className="sound-button" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute sounds" : "Mute sounds"}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>

      <AnimatePresence mode="wait">
        {screen === "location" && (
          <motion.section key="location" className="screen location-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
            <motion.div className="location-mark" animate={reduceMotion ? undefined : { y: [0, -12, 0], scale: [1, 1.04, 1] }} transition={{ duration: 2.4, repeat: Infinity }}><MapPin size={44} /></motion.div>
            <p className="eyebrow"><Sparkles size={14} /> A little surprise awaits</p>
            <h1 className="hero-title">Hey {loveConfig.girlfriendName} <span>❤️</span></h1>
            <p className="hero-lead">Someone has created something special just for you.</p>
            <p className="privacy-copy">Before we begin this little journey of love, let&apos;s unlock your surprise.</p>
            {locationStatus && <motion.p className="location-status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{locationStatus}</motion.p>}
            <button className="primary-button" type="button" onClick={locationUnlocked ? () => setScreen("welcome") : unlockLocation} disabled={locationLoading || (!!locationStatus && !locationUnlocked)}>{locationLoading ? "Unlocking..." : locationUnlocked ? "Continue to Our World ❤️" : locationStatus ? "Location Permission Required" : "Unlock My Surprise ❤️"}{!locationLoading && locationUnlocked && <ArrowRight size={18} />}</button>
            <p className="location-note">Location is only used for this playful welcome and is never stored or sent anywhere.</p>
          </motion.section>
        )}

        {screen === "welcome" && (
          <motion.section key="welcome" className="screen welcome-screen" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <div className="welcome-portrait" aria-label="Romantic heart illustration"><Heart className="portrait-heart" fill="currentColor" /><span>S &nbsp; ♥ &nbsp; D</span></div>
            <p className="eyebrow">Our little world</p>
            <h1 className="hero-title">Welcome to Our Little World ❤️</h1>
            <h2 className="couple-name">{loveConfig.names}</h2>
            <p className="hero-lead">Every love story is beautiful, but ours is my favorite.</p>
            <div className="love-counter"><strong>{specialDays}</strong><span>beautiful days and counting</span></div>
            <button className="primary-button" type="button" onClick={() => { playTone("soft"); setScreen("quiz"); }}>Let&apos;s Begin Our Love Quiz <Heart size={18} fill="currentColor" /></button>
          </motion.section>
        )}

        {screen === "quiz" && (
          <motion.section key="quiz" className="quiz-screen" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <div className="quiz-topline"><span>Question {questionIndex + 1} / {activeQuestions.length}</span><span>{Math.round(((questionIndex + 1) / activeQuestions.length) * 100)}%</span></div>
            <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${((questionIndex + 1) / activeQuestions.length) * 100}%` }} /></div>
            <motion.div key={currentQuestion.id} className="quiz-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="question-number">{String(questionIndex + 1).padStart(2, "0")}</div>
              <h1>{currentQuestion.question}</h1>
              <div className="options-grid">
                {currentQuestion.options.map((option, index) => {
                  const selected = selectedAnswer === index;
                  const revealCorrect = submitted && index === currentQuestion.correctAnswer;
                  const revealWrong = submitted && selected && index !== currentQuestion.correctAnswer;
                  return (
                    <button key={option} type="button" className={`answer-option ${selected ? "selected" : ""} ${revealCorrect ? "correct" : ""} ${revealWrong ? "wrong" : ""}`} onClick={() => !submitted && setSelectedAnswer(index)} disabled={submitted}>
                      <span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{revealCorrect && <Check size={18} />}{revealWrong && <X size={18} />}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>{submitted && (
                <motion.div className={`feedback ${isCorrect ? "feedback-correct" : "feedback-wrong"}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <Heart fill="currentColor" className={isCorrect ? "beat-heart" : "broken-heart"} /><div><strong>{isCorrect ? "Yay! Correct Answer ❤️" : "Oops! Not quite, but I still love you 💗"}</strong><p>{isCorrect ? currentQuestion.correctMessage : currentQuestion.wrongMessage}</p></div>
                </motion.div>
              )}</AnimatePresence>
              {!submitted ? (
                <button className="primary-button quiz-button" type="button" onClick={submitAnswer} disabled={selectedAnswer === null}>Submit Answer <Heart size={17} fill="currentColor" /></button>
              ) : (
                <button className="primary-button quiz-button" type="button" onClick={nextQuestion}>{questionIndex === activeQuestions.length - 1 ? "See My Surprise ❤️" : "Next Question 💕"}<ArrowRight size={17} /></button>
              )}
            </motion.div>
          </motion.section>
        )}

        {screen === "loading" && (
          <motion.section key="loading" className="screen loading-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="loader-wrap"><div className="loader-ring loader-ring-one" /><div className="loader-ring loader-ring-two" /><Heart className="loader-heart" fill="currentColor" /></div>
            <h1>{loadingMessage}</h1><div className="loading-progress"><motion.div animate={{ width: `${loadingProgress}%` }} /></div><strong className="loading-percent">{loadingProgress}%</strong>
          </motion.section>
        )}

        {screen === "result" && (
          <motion.section key="result" className="result-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {score >= 7 && <div className="confetti" aria-hidden="true" />}
            <div className="result-grid">
              <div className="result-copy">
                <p className="eyebrow"><Sparkles size={14} /> {score >= 7 ? "Love test complete" : "The heart always wins"}</p>
                <h1>{score >= 7 ? "Congratulations, My Love! ❤️" : "Love is not about getting every answer right! ❤️"}</h1>
                <p className="result-subtitle">{score >= 7 ? "You passed the Love Test!" : "You will always have a special place in my heart."}</p>
                <div className="score-row"><motion.div className="score-ring" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><span><strong>{score}</strong>/10</span></motion.div><p>{score >= 7 ? "Our love compatibility is written in the stars." : "A few answers can miss; a real bond never will."}</p></div>
                <div className="love-letter">{loveLetter.split("").map((character, index) => <span key={index} style={{ animationDelay: reduceMotion ? "0ms" : `${Math.min(index * 14, 7000)}ms` }}>{character}</span>)}</div>
                <div className="result-actions"><button className="primary-button" type="button" onClick={() => setSurpriseOpen(true)}><Gift size={18} /> One More Surprise 💝</button><button className="secondary-button" type="button" onClick={restart}><RotateCcw size={18} /> Try Again, My Love 💕</button></div>
              </div>
              <motion.div className="photo-column" initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.35, duration: 0.8 }}>
                <div className="photo-frame"><span className="photo-heart photo-heart-one">♥</span><span className="photo-heart photo-heart-two">♥</span>{!photoMissing ? <Image src={loveConfig.couplePhoto} alt="Shivam and Divya together" fill priority sizes="(max-width: 768px) 82vw, 390px" onError={() => setPhotoMissing(true)} /> : <div className="photo-fallback"><span>S</span><Heart fill="currentColor" /><span>D</span></div>}</div>
                <h2>{loveConfig.names}</h2><p>Ten Questions, One Beautiful Story, Infinite Love. ❤️</p>
              </motion.div>
            </div>
            <AnimatePresence>{surpriseOpen && (
              <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSurpriseOpen(false)}>
                <motion.div className="surprise-modal" role="dialog" aria-modal="true" initial={{ scale: 0.85, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(event) => event.stopPropagation()}>
                  <button className="modal-close" type="button" onClick={() => setSurpriseOpen(false)} aria-label="Close surprise"><X size={18} /></button><Gift className="modal-gift" /><p className="eyebrow">Just for you</p><h2>One more reason to smile 💝</h2><p>{loveConfig.surpriseMessage}</p>
                </motion.div>
              </motion.div>
            )}</AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
