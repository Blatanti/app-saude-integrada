"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { ArrowLeft, Smile, Meh, Frown, Angry, Heart, Check } from "lucide-react";

interface CheckinProps {
  onBack: () => void;
}

export default function CheckinScreen({ onBack }: CheckinProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [energy, setEnergy] = useState(50);
  const [stress, setStress] = useState(50);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const moods = [
    { id: 5, icon: Heart, label: "Muito bem", color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" },
    { id: 4, icon: Smile, label: "Bem", color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
    { id: 3, icon: Meh, label: "Normal", color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
    { id: 2, icon: Frown, label: "Mal", color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" },
    { id: 1, icon: Angry, label: "Muito mal", color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" }
  ];

  const handleSave = () => {
    setSaved(true);
    setShowConfetti(true);
    setTimeout(() => {
      setSaved(false);
      setShowConfetti(false);
      onBack();
    }, 3000);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-purple-950/20 dark:to-gray-900 overflow-y-auto pb-24">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          colors={['#a855f7', '#ec4899', '#8b5cf6', '#f97316']}
          numberOfPieces={200}
          recycle={false}
        />
      )}

      {/* Header */}
      <motion.div
        className="px-6 pt-12 pb-6 flex items-center space-x-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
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
            Check-in Emocional
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Como você está se sentindo agora?
          </p>
        </div>
      </motion.div>

      <div className="px-6 space-y-8">
        {/* Emojis em círculo */}
        <motion.div
          className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-8 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Selecione seu humor
          </h3>
          <div className="flex justify-center items-center space-x-3">
            {moods.map((mood, index) => {
              const Icon = mood.icon;
              const isSelected = selectedMood === mood.id;
              return (
                <motion.button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id)}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    isSelected ? `${mood.bg}` : "bg-gray-100 dark:bg-gray-800"
                  }`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: isSelected ? 1.1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={isSelected ? { scale: [1, 1.1, 1], transition: { duration: 0.6, repeat: Infinity } } : {}}
                >
                  <Icon className={`w-8 h-8 ${isSelected ? mood.color : "text-gray-400"}`} />
                </motion.button>
              );
            })}
          </div>
          {selectedMood && (
            <motion.p
              className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {moods.find(m => m.id === selectedMood)?.label}
            </motion.p>
          )}
        </motion.div>

        {/* Slider Energia */}
        <motion.div
          className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Energia
            </h3>
            <motion.span
              className="text-2xl font-bold text-purple-600"
              key={energy}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.3 }}
            >
              {energy}%
            </motion.span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(168, 85, 247) 0%, rgb(168, 85, 247) ${energy}%, rgb(229, 231, 235) ${energy}%, rgb(229, 231, 235) 100%)`
            }}
          />
        </motion.div>

        {/* Slider Estresse */}
        <motion.div
          className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Estresse
            </h3>
            <motion.span
              className="text-2xl font-bold text-pink-600"
              key={stress}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.3 }}
            >
              {stress}%
            </motion.span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={stress}
            onChange={(e) => setStress(Number(e.target.value))}
            className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(236, 72, 153) 0%, rgb(236, 72, 153) ${stress}%, rgb(229, 231, 235) ${stress}%, rgb(229, 231, 235) 100%)`
            }}
          />
        </motion.div>

        {/* Campo de nota */}
        <motion.div
          className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Quer anotar algo?
          </h3>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Escreva como você está se sentindo..."
            className="w-full h-32 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 text-gray-900 dark:text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </motion.div>

        {/* Botão Salvar */}
        <motion.button
          onClick={handleSave}
          disabled={!selectedMood}
          className={`w-full py-4 rounded-[20px] font-semibold text-white shadow-lg ${
            selectedMood ? "bg-gradient-to-r from-purple-500 to-pink-500" : "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={selectedMood ? { scale: 1.02, transition: { duration: 0.2 } } : {}}
          whileTap={selectedMood ? { scale: 0.98 } : {}}
        >
          {saved ? (
            <motion.span
              className="flex items-center justify-center space-x-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
            >
              <Check className="w-5 h-5" />
              <span>Salvo!</span>
            </motion.span>
          ) : (
            "Salvar estado"
          )}
        </motion.button>
      </div>
    </div>
  );
}