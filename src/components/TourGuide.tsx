import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import MascotAlvine from "./MascotAlvine";
import { playClickSound, playOwlHoot } from "../utils/audio";

interface TourProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
}

export default function TourGuide({ isOpen, onClose, userName = "" }: TourProps) {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const tourSteps = [
    {
      title: "Olá, estudante!",
      content: `Seja muito bem-vindo(a) ao Alvinegra Arcade, ${userName || "colega"}! Eu sou a Alvinegra, sua guia e mascote sábia nesta jornada de conhecimento contábil e financeiro. Vamos dar uma rápida volta pelo app?`,
      mood: "talk" as const,
    },
    {
      title: "As 4 Competências (Semanas 1 a 16)",
      content: "Nossos estudos são divididos em 4 blocos sequenciais: Economia básica, Oferta & Demanda, Matemática Financeira (Juros/Amortizações) e Gestão de Custos/Valuation. Cada bloco tem 20 desafios completos tirados diretamente de referências consagradas!",
      mood: "idle" as const,
    },
    {
      title: "Sistema de Vidas (Corações)",
      content: "No estilo dos melhores arcades e do Duolingo, você começa com 5 vidas. Se errar uma questão, perde um coração. Mas não se preocupe: se as vidas acabarem, preparei questões extras de recuperação para você reatar suas vidas!",
      mood: "curious" as const,
    },
    {
      title: "O Botão 'Saiba mais'",
      content: "Para cada pergunta, você pode clicar em 'Saiba mais' para abrir um painel de curiosidades teóricas sobre o tema. Eu apareço lá para te dar uma dica extra preciosa e expandir sua sabedoria!",
      mood: "success" as const,
    },
    {
      title: "Revisão Inteligente e Simulado Final",
      content: "Quer se testar para valer? O 'Simulado Final' reúne 20 questões mistas de todo o curso sob um cronômetro regressivo. E a 'Revisão Inteligente' foca especificamente em retestar conceitos que você errou anteriormente!",
      mood: "idle" as const,
    },
    {
      title: "Controles de Acessibilidade e Som",
      content: "No topo, você pode ligar/desligar o áudio, alternar para o Modo Escuro (Dark Mode) para conforto noturno e alterar o tamanho da fonte (T- / T+) para ler melhor. Sinta-se confortável!",
      mood: "talk" as const,
    },
    {
      title: "Tudo Pronto!",
      content: "Você também pode acessar as Referências Bibliográficas em padrão ABNT a qualquer momento. Desejo a você um excelente estudo e muito entendimento! Como diz Provérbios 3:13: 'Feliz o homem que acha a sabedoria e obtém o entendimento.' Vamos começar?",
      mood: "success" as const,
    }
  ];

  const handleNext = () => {
    playClickSound();
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      if (currentStep === tourSteps.length - 2) {
        playOwlHoot();
      }
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    playClickSound();
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          className="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-amber-400 relative overflow-hidden"
        >
          {/* Top progress dots */}
          <div className="flex justify-center space-x-1.5 mb-4">
            {tourSteps.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentStep ? "w-6 bg-amber-500" : "w-2 bg-slate-300 dark:bg-slate-600"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-col items-center text-center">
            {/* Mascot Container */}
            <MascotAlvine
              mood={tourSteps[currentStep].mood}
              size={120}
              interactive={false}
              className="mb-4"
            />

            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-tight mb-2">
              {tourSteps[currentStep].title}
            </h2>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed min-h-[100px] flex items-center justify-center px-2">
              {tourSteps[currentStep].content}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all ${
                currentStep === 0
                  ? "text-slate-300 dark:text-slate-600 cursor-not-allowed"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              Anterior
            </button>

            <div className="space-x-2">
              {currentStep < tourSteps.length - 1 && (
                <button
                  onClick={onClose}
                  className="px-3 py-2 text-xs text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
                >
                  Pular
                </button>
              )}
              <button
                onClick={handleNext}
                className="px-5 py-2.5 text-xs md:text-sm font-bold bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl shadow-md hover:shadow-lg transform active:scale-95 transition-all"
              >
                {currentStep === tourSteps.length - 1 ? "Pronto! Começar" : "Próximo"}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
