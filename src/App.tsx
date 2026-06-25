import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Type,
  Award,
  Sparkles,
  BookOpen,
  RotateCcw,
  Compass,
  HelpCircle,
  CheckCircle2,
  XCircle,
  User,
  Mail,
  Book,
  Timer,
  ChevronRight,
  LogOut,
  Play,
  RotateCw,
  Info,
  Home
} from "lucide-react";

import { questionsData, extraQuestionsData, COMPETENCES } from "./data/questions";
import { Question, Competence } from "./types";
import MascotAlvine from "./components/MascotAlvine";
import TourGuide from "./components/TourGuide";
import ReferencesABNT from "./components/ReferencesABNT";
import {
  playClickSound,
  playCorrectSound,
  playIncorrectSound,
  playOwlHoot,
  setMuted,
  getMuted
} from "./utils/audio";

export default function App() {
  // --- Persistent State ---
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem("alvine_userName") || "";
  });
  const [hasEntered, setHasEntered] = useState<boolean>(() => {
    return localStorage.getItem("alvine_hasEntered") === "true";
  });
  const [isTourOpen, setIsTourOpen] = useState<boolean>(() => {
    return localStorage.getItem("alvine_tourCompleted") !== "true";
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("alvine_darkMode") === "true";
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem("alvine_soundMuted");
    if (saved !== null) {
      const isMuted = saved === "true";
      setMuted(isMuted);
      return isMuted;
    }
    return false;
  });
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg" | "xl">(() => {
    return (localStorage.getItem("alvine_fontSize") as any) || "base";
  });

  // --- Game State ---
  const [lives, setLives] = useState<number>(() => {
    const savedLives = localStorage.getItem("alvine_lives");
    return savedLives !== null ? parseInt(savedLives) : 5;
  });
  const [score, setScore] = useState<number>(() => {
    const savedScore = localStorage.getItem("alvine_score");
    return savedScore !== null ? parseInt(savedScore) : 0;
  });
  const [streak, setStreak] = useState<number>(() => {
    const savedStreak = localStorage.getItem("alvine_streak");
    return savedStreak !== null ? parseInt(savedStreak) : 0;
  });
  const [completedQuestions, setCompletedQuestions] = useState<string[]>(() => {
    const saved = localStorage.getItem("alvine_completedQuestions");
    return saved ? JSON.parse(saved) : [];
  });
  const [wrongQuestions, setWrongQuestions] = useState<string[]>(() => {
    const saved = localStorage.getItem("alvine_wrongQuestions");
    return saved ? JSON.parse(saved) : [];
  });

  // --- Navigation & Quiz Modes State ---
  const [activeTab, setActiveTab] = useState<"competences" | "simulado" | "review" | "references">("competences");
  const [activeQuiz, setActiveQuiz] = useState<{
    type: "competence" | "simulado" | "review" | "extra";
    competenceId?: number;
    questionsList: any[];
    currentIndex: number;
    selectedOptionIndex: number | null;
    isAnswered: boolean;
    isCorrect: boolean | null;
  } | null>(null);

  // --- Extras / Modals ---
  const [curiosityModal, setCuriosityModal] = useState<string | null>(null); // curiosity text
  const [showLogoutConfirm, setShowLogoutConfirm] = useState<boolean>(false);
  const [recoveryModalOpen, setRecoveryModalOpen] = useState<boolean>(false);
  const [simuladoTimer, setSimuladoTimer] = useState<number>(1200); // 20 minutes in seconds
  const [simuladoActive, setSimuladoActive] = useState<boolean>(false);
  const timerIntervalRef = useRef<any>(null);

  // --- Sync State to LocalStorage ---
  useEffect(() => {
    localStorage.setItem("alvine_userName", userName);
    localStorage.setItem("alvine_hasEntered", hasEntered.toString());
    localStorage.setItem("alvine_tourCompleted", (!isTourOpen).toString());
    localStorage.setItem("alvine_darkMode", darkMode.toString());
    localStorage.setItem("alvine_soundMuted", soundMuted.toString());
    localStorage.setItem("alvine_fontSize", fontSize);
    localStorage.setItem("alvine_lives", lives.toString());
    localStorage.setItem("alvine_score", score.toString());
    localStorage.setItem("alvine_streak", streak.toString());
    localStorage.setItem("alvine_completedQuestions", JSON.stringify(completedQuestions));
    localStorage.setItem("alvine_wrongQuestions", JSON.stringify(wrongQuestions));
  }, [userName, hasEntered, isTourOpen, darkMode, soundMuted, fontSize, lives, score, streak, completedQuestions, wrongQuestions]);

  // Timer effect for Simulado
  useEffect(() => {
    if (simuladoActive && activeQuiz && activeQuiz.type === "simulado") {
      timerIntervalRef.current = setInterval(() => {
        setSimuladoTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            finishSimulado();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [simuladoActive, activeQuiz]);

  const finishSimulado = () => {
    setSimuladoActive(false);
    if (activeQuiz) {
      // Force end quiz
      setActiveQuiz((prev) => prev ? { ...prev, currentIndex: prev.questionsList.length } : null);
    }
  };

  const toggleSound = () => {
    const nextMuted = !soundMuted;
    setSoundMuted(nextMuted);
    setMuted(nextMuted);
    if (!nextMuted) {
      playClickSound();
    }
  };

  const handleFontSizeCycle = () => {
    playClickSound();
    const sizes: ("sm" | "base" | "lg" | "xl")[] = ["sm", "base", "lg", "xl"];
    const nextIdx = (sizes.indexOf(fontSize) + 1) % sizes.length;
    setFontSize(sizes[nextIdx]);
  };

  // Convert current selected font size to tailwind text class
  const getFontSizeClass = (type: "question" | "text") => {
    if (type === "question") {
      switch (fontSize) {
        case "sm": return "text-sm md:text-base font-semibold";
        case "base": return "text-base md:text-lg font-bold";
        case "lg": return "text-lg md:text-xl font-bold";
        case "xl": return "text-xl md:text-2xl font-black";
      }
    } else {
      switch (fontSize) {
        case "sm": return "text-xs md:text-sm";
        case "base": return "text-sm md:text-base";
        case "lg": return "text-base md:text-lg";
        case "xl": return "text-lg md:text-xl";
      }
    }
  };

  // --- Handlers for Game Actions ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    playOwlHoot();
    setHasEntered(true);
    setIsTourOpen(true); // Always launch tour for first setup
  };

  const handleStartCompetence = (competenceId: number) => {
    playClickSound();
    // Filter questions for this competence
    const list = questionsData.filter((q) => q.competencia === competenceId);
    
    // Sort or shuffle slightly if desired, but keep sequential or organized for learning
    setActiveQuiz({
      type: "competence",
      competenceId,
      questionsList: list,
      currentIndex: 0,
      selectedOptionIndex: null,
      isAnswered: false,
      isCorrect: null,
    });
  };

  const handleStartSimulado = () => {
    playClickSound();
    // Pick 5 random questions from each competence to form a final exam of 20 questions
    const selected: any[] = [];
    [1, 2, 3, 4].forEach((cId) => {
      const compPool = questionsData.filter((q) => q.competencia === cId);
      const shuffled = [...compPool].sort(() => 0.5 - Math.random());
      selected.push(...shuffled.slice(0, 5));
    });
    
    // Shuffle the final 20
    const finalShuffled = selected.sort(() => 0.5 - Math.random());

    setSimuladoTimer(1200); // 20 mins
    setSimuladoActive(true);
    setActiveQuiz({
      type: "simulado",
      questionsList: finalShuffled,
      currentIndex: 0,
      selectedOptionIndex: null,
      isAnswered: false,
      isCorrect: null,
    });
  };

  const handleStartReview = () => {
    playClickSound();
    let list: any[] = [];
    
    if (wrongQuestions.length > 0) {
      // Load previous failed questions
      list = questionsData.filter((q) => wrongQuestions.includes(q.id.toString()));
    } else {
      // If none wrong yet, grab 10 random challenging questions from the system
      list = [...questionsData].sort(() => 0.5 - Math.random()).slice(0, 10);
    }

    setActiveQuiz({
      type: "review",
      questionsList: list,
      currentIndex: 0,
      selectedOptionIndex: null,
      isAnswered: false,
      isCorrect: null,
    });
  };

  const handleStartExtraLifeQuestion = () => {
    setRecoveryModalOpen(false);
    playClickSound();
    // Pick a random question from extra pool
    const randomExtra = extraQuestionsData[Math.floor(Math.random() * extraQuestionsData.length)];
    
    setActiveQuiz({
      type: "extra",
      questionsList: [randomExtra],
      currentIndex: 0,
      selectedOptionIndex: null,
      isAnswered: false,
      isCorrect: null,
    });
  };

  const handleSelectOption = (idx: number) => {
    if (activeQuiz?.isAnswered) return;
    playClickSound();
    setActiveQuiz((prev) => prev ? { ...prev, selectedOptionIndex: idx } : null);
  };

  const handleVerifyAnswer = () => {
    if (!activeQuiz || activeQuiz.selectedOptionIndex === null || activeQuiz.isAnswered) return;

    const currentQuestion = activeQuiz.questionsList[activeQuiz.currentIndex];
    const isCorrect = activeQuiz.selectedOptionIndex === currentQuestion.correctAnswer;

    if (isCorrect) {
      playCorrectSound();
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
      
      // Save completed question
      if (!completedQuestions.includes(currentQuestion.id.toString())) {
        setCompletedQuestions((prev) => [...prev, currentQuestion.id.toString()]);
      }
      // Remove from wrong questions list if corrected
      if (wrongQuestions.includes(currentQuestion.id.toString())) {
        setWrongQuestions((prev) => prev.filter((id) => id !== currentQuestion.id.toString()));
      }
    } else {
      playIncorrectSound();
      setStreak(0);
      
      // Save wrong question for smart review
      if (!wrongQuestions.includes(currentQuestion.id.toString())) {
        setWrongQuestions((prev) => [...prev, currentQuestion.id.toString()]);
      }

      // Lose life if it's not a simulation or a free test
      if (activeQuiz.type !== "simulado" && activeQuiz.type !== "extra") {
        setLives((prev) => {
          const nextLives = Math.max(0, prev - 1);
          if (nextLives === 0) {
            // Trigger recovery modal
            setRecoveryModalOpen(true);
          }
          return nextLives;
        });
      }
    }

    setActiveQuiz((prev) => prev ? { ...prev, isAnswered: true, isCorrect } : null);
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    playClickSound();

    // If it was a life recovery question
    if (activeQuiz.type === "extra") {
      if (activeQuiz.isCorrect) {
        setLives(2); // Recover to 2 lives
        playOwlHoot();
      }
      setActiveQuiz(null);
      setActiveTab("competences");
      return;
    }

    const nextIndex = activeQuiz.currentIndex + 1;
    if (nextIndex < activeQuiz.questionsList.length) {
      setActiveQuiz((prev) => prev ? {
        ...prev,
        currentIndex: nextIndex,
        selectedOptionIndex: null,
        isAnswered: false,
        isCorrect: null,
      } : null);
    } else {
      // Completed the quiz!
      if (activeQuiz.type === "simulado") {
        setSimuladoActive(false);
      }
      // Return to menu with proud owl hoot
      playOwlHoot();
      setActiveQuiz(null);
    }
  };

  const handleQuitQuiz = () => {
    playClickSound();
    setSimuladoActive(false);
    setActiveQuiz(null);
  };

  // Format seconds to mm:ss
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-screen transition-all font-sans antialiased pb-12">
        
        {/* --- TOUR GUIDE OVERLAY --- */}
        <TourGuide
          isOpen={isTourOpen && hasEntered}
          onClose={() => {
            playOwlHoot();
            setIsTourOpen(false);
          }}
          userName={userName}
        />

        {/* --- ACCESS / LOGIN GATE --- */}
        <AnimatePresence>
          {!hasEntered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-tr from-amber-400 via-orange-500 to-amber-600 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-y-auto"
            >
              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl max-w-lg w-full shadow-2xl border-4 border-amber-300 dark:border-slate-700 space-y-6 text-center my-8">
                
                {/* Wise animated owl on login */}
                <MascotAlvine mood="idle" size={140} className="mx-auto" />

                <div className="space-y-1">
                  <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight font-display">
                    Alvinegra <span className="text-amber-500 font-pixel text-base block sm:inline bg-black px-2 py-0.5 rounded border border-amber-500">ARCADE</span>
                  </h1>
                  <p className="text-amber-600 dark:text-amber-400 text-xs font-black uppercase tracking-widest font-pixel pt-2">
                    ATARI RETRO SYSTEM
                  </p>
                </div>

                {/* Credits required exactly */}
                <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl text-left space-y-2 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <User className="w-3.5 h-3.5 text-amber-500" />
                    <span>Desenvolvido por <strong className="text-slate-700 dark:text-slate-300">Anderson Daniel</strong></span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-amber-500" />
                    <span><strong className="text-slate-700 dark:text-slate-300">@anderson.vieira.contabil</strong> - adanv.vieira@gmail.com</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800">
                    <p className="text-xs italic text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                      &ldquo;Como é feliz o homem que acha a sabedoria, o homem que obtém entendimento&rdquo;.
                    </p>
                    <p className="text-[10px] font-bold text-center text-slate-400 dark:text-slate-500 mt-1">
                      Provérbios 3:13
                    </p>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Digite seu nome para o Tour..."
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-bold border-2 border-transparent focus:border-amber-400 focus:outline-none transition-all text-center"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700 text-slate-900 dark:text-slate-100 font-black py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transform active:scale-95 transition-all text-sm md:text-base flex items-center justify-center space-x-2"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>INICIAR JORNADA</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- GLOBAL APP INTERFACE --- */}
        {hasEntered && (
          <div>
            {/* TOP NAVIGATION BAR */}
            <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-700 shadow-sm px-4 py-3">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                
                {/* Logo */}
                <div
                  onClick={() => {
                    playOwlHoot();
                    setActiveQuiz(null);
                    setActiveTab("competences");
                  }}
                  className="flex items-center space-x-3 cursor-pointer group"
                >
                  <MascotAlvine mood="idle" size={44} interactive={false} />
                  <div>
                    <h1 className="text-lg font-black text-slate-800 dark:text-slate-100 group-hover:text-amber-500 transition-colors font-display tracking-wide flex items-center gap-1.5">
                      Alvinegra <span className="bg-amber-500 text-slate-900 text-[9px] font-pixel px-1.5 py-0.5 rounded border border-black">ARCADE</span>
                    </h1>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono tracking-widest">
                      RETRO SYSTEM v1.2.0
                    </p>
                  </div>
                </div>

                {/* Dashboard Stats */}
                <div className="flex items-center space-x-4 bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-2xl border border-slate-200/50 dark:border-slate-800 font-mono">
                  {/* Streak */}
                  <div className="flex items-center space-x-1" title="Sua ofensiva de estudos!">
                    <span className="text-lg">🔥</span>
                    <span className="text-xs font-black text-orange-500">{streak}</span>
                  </div>

                  {/* Score */}
                  <div className="flex items-center space-x-1" title="Pontuação Geral">
                    <span className="text-lg">🏆</span>
                    <span className="text-xs font-black text-amber-500">{score} XP</span>
                  </div>

                  {/* Lives */}
                  <div className="flex items-center space-x-1" title="Corações/Vidas restantes">
                    <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" />
                    <span className="text-xs font-black text-red-500">{lives}/5</span>
                  </div>
                </div>

                {/* Global Controls & Access */}
                <div className="flex items-center space-x-2">
                  {/* Home Button (Return to Main Page) */}
                  <button
                    onClick={() => {
                      playOwlHoot();
                      setSimuladoActive(false);
                      setActiveQuiz(null);
                      setActiveTab("competences");
                    }}
                    className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold flex items-center space-x-1.5 shadow-md active:translate-y-0.5 transition-all"
                    title="Retornar à Página Principal (Home)"
                  >
                    <Home className="w-4 h-4" />
                    <span className="text-[10px] font-pixel hidden lg:inline tracking-tighter">HOME</span>
                  </button>
                  {/* Text Size Control */}
                  <button
                    onClick={handleFontSizeCycle}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-300"
                    title={`Ajustar Tamanho da Letra (Atual: ${fontSize.toUpperCase()})`}
                  >
                    <Type className="w-5 h-5" />
                  </button>

                  {/* Sound Toggle */}
                  <button
                    onClick={toggleSound}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-300"
                    title={soundMuted ? "Desativar Mudo" : "Ativar Mudo"}
                  >
                    {soundMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5 text-green-500" />}
                  </button>

                  {/* Dark Mode Toggle */}
                  <button
                    onClick={() => {
                      playClickSound();
                      setDarkMode(!darkMode);
                    }}
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 transition-all text-slate-600 dark:text-slate-300"
                    title="Alternar Modo Escuro"
                  >
                    {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
                  </button>

                  {/* Logout/Reset Name */}
                  <button
                    onClick={() => {
                      playClickSound();
                      setShowLogoutConfirm(true);
                    }}
                    className="p-2.5 rounded-xl bg-red-100 hover:bg-red-200 dark:bg-red-950/30 dark:hover:bg-red-900/30 text-red-600 transition-all"
                    title="Sair do Perfil"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>

              </div>
            </header>

            {/* TAB CONTAINER / CONTENT VIEW */}
            <main className="max-w-7xl mx-auto px-4 mt-6">
              
              {/* If a quiz is currently active, render the Quiz Player ONLY */}
              {activeQuiz ? (
                <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                  
                  {/* Quiz Header */}
                  <div className="bg-slate-50 dark:bg-slate-900/60 p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                    <button
                      onClick={handleQuitQuiz}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    >
                      ✕ Sair do Exercício
                    </button>

                    <div className="flex items-center space-x-3 flex-1 mx-4 max-w-md">
                      <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-full w-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-300"
                          style={{
                            width: `${((activeQuiz.currentIndex + 1) / activeQuiz.questionsList.length) * 100}%`
                          }}
                        />
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-500 whitespace-nowrap">
                        {activeQuiz.currentIndex + 1} / {activeQuiz.questionsList.length}
                      </span>
                    </div>

                    {/* Timer indicator if Simulado */}
                    {activeQuiz.type === "simulado" && (
                      <div className="flex items-center space-x-1.5 bg-red-100 dark:bg-red-950/30 px-3 py-1.5 rounded-xl border border-red-200/50 dark:border-red-900/20 text-red-600 font-mono text-xs font-black">
                        <Timer className="w-4 h-4 animate-pulse" />
                        <span>{formatTime(simuladoTimer)}</span>
                      </div>
                    )}
                  </div>

                  {/* Active Question Panel */}
                  <div className="p-6 md:p-8 space-y-6">
                    {/* Alvine owl showing mood in quiz */}
                    <div className="flex flex-col md:flex-row gap-6 items-center bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                      <MascotAlvine
                        mood={
                          activeQuiz.isAnswered
                            ? activeQuiz.isCorrect
                              ? "success"
                              : "error"
                            : "curious"
                        }
                        size={80}
                        className="flex-shrink-0"
                      />
                      <div className="space-y-1 text-center md:text-left">
                        <h4 className="text-xs font-bold font-mono uppercase text-amber-600 dark:text-amber-400">
                          {activeQuiz.type === "extra"
                            ? "Desafio de Recuperação de Vida!"
                            : activeQuiz.type === "simulado"
                            ? "Simulado Final — Prova Integrada"
                            : activeQuiz.type === "review"
                            ? "Revisão Inteligente"
                            : `Competência ${activeQuiz.competenceId}`}
                        </h4>
                        <p className={`text-slate-700 dark:text-slate-300 font-medium ${getFontSizeClass("question")}`}>
                          {activeQuiz.questionsList[activeQuiz.currentIndex]?.question}
                        </p>
                      </div>
                    </div>

                    {/* Option Cards */}
                    <div className="grid gap-3.5">
                      {activeQuiz.questionsList[activeQuiz.currentIndex]?.options.map((option: string, idx: number) => {
                        const isSelected = activeQuiz.selectedOptionIndex === idx;
                        const isCorrectOption = idx === activeQuiz.questionsList[activeQuiz.currentIndex]?.correctAnswer;
                        const isAnswered = activeQuiz.isAnswered;

                        let borderStyle = "border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800";
                        let labelStyle = "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400";

                        if (isSelected && !isAnswered) {
                          borderStyle = "border-amber-400 dark:border-amber-500 ring-2 ring-amber-400/20 bg-amber-50/10 dark:bg-amber-500/10";
                          labelStyle = "bg-amber-400 text-slate-900 font-black";
                        } else if (isAnswered) {
                          if (isCorrectOption) {
                            borderStyle = "border-green-500 dark:border-green-600 bg-green-500/10 text-green-950 dark:text-green-100 ring-2 ring-green-500/20";
                            labelStyle = "bg-green-500 text-white font-black";
                          } else if (isSelected && !activeQuiz.isCorrect) {
                            borderStyle = "border-red-500 dark:border-red-600 bg-red-500/10 text-red-950 dark:text-red-100 ring-2 ring-red-500/20";
                            labelStyle = "bg-red-500 text-white font-black";
                          } else {
                            borderStyle = "border-slate-200 dark:border-slate-700 opacity-50 bg-white dark:bg-slate-800";
                          }
                        }

                        return (
                          <div
                            key={idx}
                            onClick={() => handleSelectOption(idx)}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-4 ${borderStyle}`}
                          >
                            <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold font-mono transition-colors ${labelStyle}`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className={`flex-1 font-medium ${getFontSizeClass("text")}`}>
                              {option}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Action buttons (Check Answer or curiosity / Saiba mais) */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        onClick={() => {
                          const currentQuestion = activeQuiz.questionsList[activeQuiz.currentIndex];
                          playOwlHoot();
                          setCuriosityModal(currentQuestion.curiosity);
                        }}
                        className="px-5 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-bold text-sm transition-all active:scale-95 flex items-center justify-center space-x-2"
                      >
                        <Info className="w-5 h-5 text-amber-500" />
                        <span>🦉 Saiba mais</span>
                      </button>

                      <button
                        onClick={handleVerifyAnswer}
                        disabled={activeQuiz.selectedOptionIndex === null || activeQuiz.isAnswered}
                        className={`flex-1 font-black py-4 px-6 rounded-2xl shadow-md transition-all text-sm md:text-base active:scale-95 text-center ${
                          activeQuiz.isAnswered
                            ? "bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500 cursor-not-allowed shadow-none"
                            : activeQuiz.selectedOptionIndex === null
                            ? "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed shadow-none"
                            : "bg-amber-500 text-slate-900 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700 dark:text-white"
                        }`}
                      >
                        VERIFICAR RESPOSTA
                      </button>
                    </div>

                  </div>

                  {/* BOTTOM SLIDING FEEDBACK PANEL */}
                  <AnimatePresence>
                    {activeQuiz.isAnswered && (
                      <motion.div
                        initial={{ y: 150, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 150, opacity: 0 }}
                        className={`p-6 border-t-4 ${
                          activeQuiz.isCorrect
                            ? "bg-green-50 dark:bg-emerald-950/30 border-green-500"
                            : "bg-red-50 dark:bg-red-950/30 border-red-500"
                        }`}
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          
                          {/* Left layout with text */}
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center space-x-2">
                              {activeQuiz.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                                  <h3 className="text-lg font-black text-green-800 dark:text-green-300">
                                    Excelente Trabalho! Resposta Correta!
                                  </h3>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-6 h-6 text-red-600" />
                                  <h3 className="text-lg font-black text-red-800 dark:text-red-300">
                                    Ops, não foi dessa vez!
                                  </h3>
                                </>
                              )}
                            </div>

                            {/* Study Tip if incorrect */}
                            {!activeQuiz.isCorrect && (
                              <p className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-wide bg-red-100 dark:bg-red-950/50 p-2 rounded-xl border border-dashed border-red-300 dark:border-red-900/30">
                                💡 {activeQuiz.questionsList[activeQuiz.currentIndex]?.studyTip || "Estude este conceito básico!"}
                              </p>
                            )}

                            {/* Answer Explanation / Gabarito comentado */}
                            <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800">
                              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                                Comentário do Gabarito:
                              </p>
                              <p className={`text-slate-600 dark:text-slate-300 leading-relaxed ${getFontSizeClass("text")}`}>
                                {activeQuiz.questionsList[activeQuiz.currentIndex]?.explanation}
                              </p>
                            </div>
                          </div>

                          {/* Next / Continuar Button */}
                          <button
                            onClick={handleNextQuestion}
                            className={`w-full md:w-auto px-8 py-4 font-black rounded-2xl shadow-md hover:shadow-lg transition-all transform active:scale-95 text-center ${
                              activeQuiz.isCorrect
                                ? "bg-green-600 text-white hover:bg-green-700"
                                : "bg-red-600 text-white hover:bg-red-700"
                            }`}
                          >
                            CONTINUAR
                          </button>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              ) : (
                /* --- GENERAL DASHBOARD & PAGES --- */
                <div className="space-y-6">
                  
                  {/* Dashboard top welcome alert */}
                  <div className="bg-slate-900 text-white border-4 border-double border-amber-500 p-5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl relative overflow-hidden atari-scanlines">
                    <div className="flex items-center space-x-4 z-10">
                      <MascotAlvine mood="curious" size={75} interactive={false} />
                      <div>
                        <h2 className="text-xl font-bold tracking-tight font-display text-amber-400">
                          Bem-vindo ao Alvinegra Arcade, <span className="text-white underline decoration-amber-500 decoration-2 font-extrabold">{userName}</span>!
                        </h2>
                        <p className="text-xs text-slate-300 max-w-xl font-mono pt-1">
                          Sua jornada inteligente de finanças corporativas e contabilidade. Responda os desafios de cada competência para acumular XP e dominar as provas do semestre!
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsTourOpen(true)}
                      className="px-4 py-2.5 text-xs font-pixel bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl shadow-md border-2 border-black transition-all active:translate-y-0.5 z-10"
                    >
                      TOUR GUIDE 🦉
                    </button>
                  </div>

                  {/* --- PERCURSO ACADÊMICO & STATUS HUD (ALWAYS VISIBLE AT THE TOP) --- */}
                  <div className="grid md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/60 p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800 shadow-sm">
                    {/* Academic Journey Progress bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                          Percurso Acadêmico
                        </h3>
                        <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                          {completedQuestions.length} / 80 Desafios
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${(completedQuestions.length / 80) * 100}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">
                        {Math.round((completedQuestions.length / 80) * 100)}% concluído! Continue avançando na trilha.
                      </p>
                    </div>

                    {/* Hearts / Lives indicator with recovery action */}
                    <div className="space-y-2 flex flex-col justify-between">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                          Status das Vidas
                        </h3>
                        <span className="text-xs font-black text-red-500">{lives}/5 Vidas</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-1">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Heart
                              key={idx}
                              className={`w-5 h-5 ${
                                idx < lives ? "text-red-500 fill-current animate-pulse" : "text-slate-300 dark:text-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                        {lives < 5 ? (
                          <button
                            onClick={() => {
                              playClickSound();
                              setRecoveryModalOpen(true);
                            }}
                            className="bg-red-100 hover:bg-red-200 dark:bg-red-950/30 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-pixel px-2 py-1 rounded border border-red-200 dark:border-red-900/50 shadow-sm transition-all active:translate-y-0.5 cursor-pointer"
                          >
                            RECUPERAR ❤️
                          </button>
                        ) : (
                          <span className="text-[10px] text-green-500 font-bold">Vidas Cheias!</span>
                        )}
                      </div>
                    </div>

                    {/* Streak & Score Indicators */}
                    <div className="space-y-2 flex flex-col justify-between">
                      <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                        Ofensivas e Pontuação
                      </h3>
                      <div className="flex justify-between items-center bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center space-x-1">
                          <span className="text-base">🔥</span>
                          <span className="text-xs font-black text-slate-700 dark:text-slate-300 font-mono">
                            {streak} Ofensiva{streak !== 1 ? "s" : ""}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-base">🏆</span>
                          <span className="text-xs font-black text-amber-500 font-mono">
                            {score} XP
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="flex flex-wrap gap-2 border-b border-slate-200/60 dark:border-slate-800 pb-2">
                    {[
                      { id: "competences", label: "Competências (Semanas)", icon: Compass },
                      { id: "simulado", label: "Simulado Final", icon: Timer },
                      { id: "review", label: "Revisão Inteligente", icon: RotateCcw },
                      { id: "references", label: "Referências ABNT", icon: BookOpen }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => {
                            playClickSound();
                            setActiveTab(tab.id as any);
                          }}
                          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all ${
                            isActive
                              ? "bg-amber-500 text-slate-900 shadow-md"
                              : "bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* ACTIVE TAB CONTENT DISPLAY */}
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow border border-slate-100 dark:border-slate-800">
                    
                    {/* TAB: COMPETÊNCIAS */}
                    {activeTab === "competences" && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">Trilha de Aprendizagem</h3>
              <p className="text-xs text-slate-500">Conclua cada módulo para dominar o semestre (Semana 1 a 16)</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {COMPETENCES.map((comp) => {
                const totalCompQuestions = questionsData.filter((q) => q.competencia === comp.id).length;
                const completedCount = questionsData.filter((q) => q.competencia === comp.id && completedQuestions.includes(q.id.toString())).length;
                const progressPercentage = totalCompQuestions > 0 ? Math.round((completedCount / totalCompQuestions) * 100) : 0;

                return (
                  <div
                    key={comp.id}
                    className={`p-6 rounded-3xl bg-gradient-to-tr ${comp.themeColor} text-white space-y-4 shadow hover:shadow-lg transform hover:-translate-y-0.5 transition-all`}
                  >
                    <div>
                      <span className="text-[10px] font-black uppercase font-mono bg-white/20 px-2 py-0.5 rounded-full">
                        {comp.weeks}
                      </span>
                      <h4 className="text-lg font-extrabold mt-1.5 leading-tight">{comp.title}</h4>
                      <p className="text-xs text-white/80 mt-1 leading-relaxed min-h-[40px]">
                        {comp.description}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span>Progresso Módulo:</span>
                        <span>{completedCount} / {totalCompQuestions} Questões</span>
                      </div>
                      <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full transition-all" style={{ width: `${progressPercentage}%` }} />
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartCompetence(comp.id)}
                      className="w-full bg-white hover:bg-slate-100 text-slate-900 font-black text-xs py-3 rounded-2xl shadow hover:shadow-md transition-all active:scale-95 text-center flex items-center justify-center space-x-2"
                    >
                      <Play className="w-4 h-4 fill-current text-slate-800" />
                      <span>PRATICAR DESAFIOS</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB: SIMULADO FINAL */}
        {activeTab === "simulado" && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">Simulado Final Integrado</h3>
              <p className="text-xs text-slate-500">20 Questões mistas de todas as competências sob pressão de tempo (20 minutos)</p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
              <MascotAlvine mood="curious" size={120} interactive={false} />
              <div className="space-y-3 flex-1 text-center md:text-left">
                <h4 className="text-base font-bold">Preparado para a prova?</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  O Simulado Final seleciona de forma aleatória 5 questões autênticas de cada uma das 4 Competências, simulando o exame universitário. Você terá 20 minutos para responder o máximo de acertos possível! 
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-2.5 py-1 rounded-lg">⏱️ 20 Minutos</span>
                  <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-2.5 py-1 rounded-lg">📋 20 Questões</span>
                  <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-2.5 py-1 rounded-lg">🛡️ Sem Perda de Vidas</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartSimulado}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 text-center flex items-center justify-center space-x-2 text-sm md:text-base"
            >
              <Timer className="w-5 h-5" />
              <span>INICIAR SIMULADO EXAME</span>
            </button>
          </div>
        )}

        {/* TAB: REVISÃO INTELIGENTE */}
        {activeTab === "review" && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">Revisão Inteligente Spaced-Repetition</h3>
              <p className="text-xs text-slate-500">Sistema adaptativo que foca nas questões que você errou ou teve dificuldades.</p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
              <MascotAlvine mood={wrongQuestions.length > 0 ? "talk" : "success"} size={120} interactive={false} />
              <div className="space-y-3 flex-1 text-center md:text-left">
                <h4 className="text-base font-bold">Acompanhamento da Alvinegra</h4>
                {wrongQuestions.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                      Identifiquei que você possui <strong className="text-amber-500">{wrongQuestions.length} questões</strong> com erros pendentes de revisão. Estude os gabaritos e repita para fixar a matéria na memória de longo prazo!
                    </p>
                    <span className="inline-block text-[10px] bg-red-100 text-red-600 dark:bg-red-950/30 font-black px-2.5 py-1 rounded-lg">
                      Foco de Estudo Necessário 🎯
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                      Parabéns! Você não possui nenhuma questão com erro no momento. Você está dominando perfeitamente a Contabilidade Comercial, Economia e Finanças! Que tal iniciarmos uma revisão aleatória geral?
                    </p>
                    <span className="inline-block text-[10px] bg-green-100 text-green-600 dark:bg-green-950/30 font-black px-2.5 py-1 rounded-lg">
                      100% de Aproveitamento! 🚀
                    </span>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleStartReview}
              className="w-full bg-amber-500 hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700 text-slate-900 dark:text-slate-100 font-black py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 text-center flex items-center justify-center space-x-2 text-sm md:text-base"
            >
              <RotateCw className="w-5 h-5" />
              <span>INICIAR REVISÃO PERSONALIZADA</span>
            </button>
          </div>
        )}

        {/* TAB: REFERÊNCIAS ABNT */}
        {activeTab === "references" && (
          <ReferencesABNT />
        )}

                  </div>

                  {/* Compact Credits Footer */}
                  <footer className="p-6 rounded-3xl bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <div className="flex items-center space-x-2">
                      <MascotAlvine mood="talk" size={32} interactive={false} />
                      <div className="text-left">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200">
                          Alvinegra - Portal do Estudante
                        </h4>
                        <p className="text-[10px] text-slate-500">
                          Licenciado para Anderson Daniel e associados acadêmicos
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 justify-center">
                      <span>📧 <strong>Fale com o Autor:</strong> adanv.vieira@gmail.com</span>
                      <span>🔗 <strong>Instagram:</strong> @anderson.vieira.contabil</span>
                    </div>
                  </footer>

                </div>
              )}
            </main>
          </div>
        )}

  {/* --- GLOBAL RECOVERY LIVES MODAL --- */}
  <AnimatePresence>
    {recoveryModalOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl border-4 border-red-500 text-center space-y-5"
        >
          <MascotAlvine mood="error" size={130} className="mx-auto" />
          <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">Suas vidas acabaram!</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Não se preocupe, Alvinegra preparou uma questão extra especial de recuperação! Se você acertá-la, recuperará vidas imediatamente para poder continuar sua caminhada de estudos!
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => {
                setRecoveryModalOpen(false);
                setActiveTab("references");
              }}
              className="px-4 py-2.5 text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-bold transition-all"
            >
              Ver Referências
            </button>
            <button
              onClick={handleStartExtraLifeQuestion}
              className="flex-1 bg-gradient-to-tr from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-black py-3 px-6 rounded-2xl shadow-lg transition-all active:scale-95"
            >
              Fazer Questão Extra! 🚀
            </button>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* --- GLOBAL CURIOSITY "SAIBA MAIS" MODAL --- */}
  <AnimatePresence>
    {curiosityModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-400 relative"
        >
          {/* Close button */}
          <button
            onClick={() => setCuriosityModal(null)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-black bg-slate-100 dark:bg-slate-700 p-2 rounded-xl transition-all"
          >
            ✕
          </button>

          <div className="flex flex-col items-center text-center space-y-4">
            <MascotAlvine mood="talk" size={110} interactive={false} />
            <h3 className="text-lg font-black text-amber-500 font-display tracking-tight">
              🦉 Curiosidade da Alvinegra!
            </h3>
            
            <div className="bg-slate-950 text-emerald-400 p-4 rounded-2xl border-2 border-amber-500 text-left max-h-[250px] overflow-y-auto font-mono atari-scanlines relative">
              <p className={`text-emerald-300 leading-relaxed ${getFontSizeClass("text")}`}>
                {curiosityModal}
              </p>
            </div>

            <button
              onClick={() => {
                playClickSound();
                setCuriosityModal(null);
              }}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-pixel py-3 rounded-2xl shadow-md transition-all active:scale-95 border-2 border-black text-xs"
            >
              Compreendi, Alvinegra! 🦉
            </button>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  {/* --- GLOBAL LOGOUT CONFIRMATION MODAL --- */}
  <AnimatePresence>
    {showLogoutConfirm && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          className="bg-slate-900 border-4 border-double border-red-500 rounded-3xl max-w-md w-full p-6 text-center shadow-2xl relative atari-scanlines text-white"
        >
          {/* Close button */}
          <button
            onClick={() => {
              playClickSound();
              setShowLogoutConfirm(false);
            }}
            className="absolute top-4 right-4 text-red-400 hover:text-white text-sm font-black bg-slate-800 w-8 h-8 flex items-center justify-center rounded-xl border border-red-500/30 transition-all cursor-pointer"
          >
            ✕
          </button>

          <div className="space-y-5">
            <MascotAlvine mood="curious" size={100} interactive={false} />
            
            <div className="space-y-2">
              <h3 className="text-sm font-black text-red-500 font-pixel uppercase tracking-tighter">
                SAIR DO ARCADE?
              </h3>
              <p className="text-xs text-slate-300 font-mono leading-relaxed max-w-xs mx-auto">
                Deseja realmente sair e alterar o perfil de estudante? Seu progresso local atual será mantido ou poderá ser resetado no novo perfil!
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => {
                  playOwlHoot();
                  setShowLogoutConfirm(false);
                  setSimuladoActive(false);
                  setActiveQuiz(null);
                  setHasEntered(false);
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-pixel py-3 px-4 rounded-xl shadow border-2 border-black text-[10px] transition-all active:translate-y-0.5 cursor-pointer"
              >
                SIM, SAIR DO SISTEMA
              </button>
              
              <button
                onClick={() => {
                  playClickSound();
                  setShowLogoutConfirm(false);
                }}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-pixel py-3 px-4 rounded-xl border-2 border-slate-700 text-[10px] transition-all active:translate-y-0.5 cursor-pointer"
              >
                NÃO, CONTINUAR JOGANDO
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>

  </div>
</div>
  );
}
