"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Save, Check, BookOpen, Calendar } from "lucide-react";

interface JournalProps {
  onBack: () => void;
}

export default function JournalScreen({ onBack }: JournalProps) {
  const [entry, setEntry] = useState("");
  const [saved, setSaved] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [currentSuggestion, setCurrentSuggestion] = useState(0);

  const suggestions = [
    "O que você aprendeu hoje?",
    "Algo que te deixou ansioso?",
    "Uma vitória do dia?",
    "Como você se sentiu ao acordar?",
    "O que te trouxe alegria hoje?"
  ];

  const history = [
    {
      id: 1,
      date: "Hoje, 14:30",
      preview: "Hoje foi um dia produtivo. Consegui finalizar o projeto que estava...",
      mood: "😊"
    },
    {
      id: 2,
      date: "Ontem, 21:15",
      preview: "Me senti um pouco ansioso com a apresentação de amanhã, mas...",
      mood: "😐"
    },
    {
      id: 3,
      date: "2 dias atrás",
      preview: "Dia incrível! Recebi um feedback muito positivo no trabalho...",
      mood: "😄"
    }
  ];

  const handleSave = () => {
    if (entry.trim()) {
      setSaved(true);
      setTimeout(() => {
        setSaved(false);
        setEntry("");
      }, 2000);
    }
  };

  const rotateSuggestion = () => {
    setCurrentSuggestion((prev) => (prev + 1) % suggestions.length);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-purple-950/20 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <motion.div
        className="px-6 pt-12 pb-6 flex items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1C22] shadow-lg flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </motion.button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Diário
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Registre seus pensamentos
            </p>
          </div>
        </div>
        <motion.button
          onClick={() => setShowHistory(!showHistory)}
          className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1C22] shadow-lg flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Calendar className="w-5 h-5 text-purple-600" />
        </motion.button>
      </motion.div>

      <AnimatePresence mode="wait">
        {showHistory ? (
          <motion.div
            key="history"
            className="px-6 space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Entradas anteriores
            </h2>
            {history.map((item, index) => (
              <motion.div
                key={item.id}
                className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{item.mood}</span>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.date}
                      </p>
                    </div>
                  </div>
                  <BookOpen className="w-5 h-5 text-purple-500" />
                </div>
                <p className="text-gray-700 dark:text-gray-300 line-clamp-2">
                  {item.preview}
                </p>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="new-entry"
            className="px-6 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Sugestão rotativa */}
            <motion.div
              onClick={rotateSuggestion}
              className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-[24px] p-6 shadow-lg cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.p
                className="text-white text-center font-medium"
                key={currentSuggestion}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                💭 {suggestions[currentSuggestion]}
              </motion.p>
              <p className="text-white/70 text-xs text-center mt-2">
                Toque para ver outra sugestão
              </p>
            </motion.div>

            {/* Campo de texto */}
            <motion.div
              className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <textarea
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
                placeholder="Comece a escrever..."
                className="w-full h-64 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 resize-none focus:outline-none text-lg leading-relaxed"
              />
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {entry.length} caracteres
                </span>
                <motion.button
                  onClick={handleSave}
                  disabled={!entry.trim() || saved}
                  className={`px-6 py-3 rounded-full font-semibold text-white shadow-lg flex items-center space-x-2 ${
                    entry.trim() && !saved
                      ? "bg-gradient-to-r from-purple-500 to-pink-500"
                      : "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
                  }`}
                  whileHover={entry.trim() && !saved ? { scale: 1.05 } : {}}
                  whileTap={entry.trim() && !saved ? { scale: 0.95 } : {}}
                >
                  {saved ? (
                    <motion.div
                      className="flex items-center space-x-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
                    >
                      <Check className="w-5 h-5" />
                      <span>Salvo!</span>
                    </motion.div>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Salvar entrada</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}