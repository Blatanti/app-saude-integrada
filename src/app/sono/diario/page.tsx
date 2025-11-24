"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Smile, Meh, Frown, Sparkles, Moon, Zap } from "lucide-react";

interface DreamEntry {
  id: string;
  title: string;
  mood: "happy" | "neutral" | "sad";
  emoji: string;
  date: string;
  content: string;
  tags: string[];
}

export default function DiarioDeSonhos() {
  const [mounted, setMounted] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [newDream, setNewDream] = useState({
    title: "",
    content: "",
    mood: "neutral" as "happy" | "neutral" | "sad",
    tags: [] as string[],
  });

  const [dreams, setDreams] = useState<DreamEntry[]>([
    {
      id: "1",
      title: "Voando sobre montanhas",
      mood: "happy",
      emoji: "🦅",
      date: "Hoje, 23:45",
      content: "Sonhei que estava voando livremente sobre montanhas cobertas de neve...",
      tags: ["lúcido"],
    },
    {
      id: "2",
      title: "Encontro com amigos antigos",
      mood: "neutral",
      emoji: "👥",
      date: "Ontem, 22:30",
      content: "Reencontrei amigos da infância em um lugar que parecia familiar...",
      tags: ["recorrente"],
    },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const moodIcons = {
    happy: Smile,
    neutral: Meh,
    sad: Frown,
  };

  const availableTags = ["pesadelo", "lúcido", "recorrente"];

  const handleSaveDream = () => {
    if (!newDream.title || !newDream.content) return;

    setAnalyzing(true);
    
    setTimeout(() => {
      const newEntry: DreamEntry = {
        id: Date.now().toString(),
        title: newDream.title,
        mood: newDream.mood,
        emoji: newDream.mood === "happy" ? "😊" : newDream.mood === "sad" ? "😔" : "😐",
        date: "Agora",
        content: newDream.content,
        tags: newDream.tags,
      };

      setDreams([newEntry, ...dreams]);
      setAnalyzing(false);
      setShowAddForm(false);
      setNewDream({ title: "", content: "", mood: "neutral", tags: [] });
    }, 2000);
  };

  const toggleTag = (tag: string) => {
    setNewDream((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter((t) => t !== tag) : [...prev.tags, tag],
    }));
  };

  if (showAddForm) {
    return (
      <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0E0F13]">
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1C22]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex items-center gap-2 text-[#555] dark:text-[#9CA3AF] hover:text-[#6366F1] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Voltar</span>
              </button>
              <button
                onClick={handleSaveDream}
                disabled={!newDream.title || !newDream.content || analyzing}
                className="bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white px-6 py-2 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all active:scale-95"
              >
                {analyzing ? "Analisando..." : "Salvar"}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="animate-[bounce_1s_ease-in-out_infinite]">
                <Moon className="w-6 h-6 text-[#6366F1]" />
              </div>
              <h2 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Novo Sonho</h2>
            </div>

            <input
              type="text"
              placeholder="Título do sonho..."
              value={newDream.title}
              onChange={(e) => setNewDream({ ...newDream, title: e.target.value })}
              className="w-full bg-gray-50 dark:bg-[#0E0F13] border-0 rounded-2xl px-4 py-3 text-[#111] dark:text-[#E3E3E3] placeholder-[#9CA3AF] mb-4 focus:ring-2 focus:ring-[#6366F1] outline-none transition-all"
            />

            <textarea
              placeholder="Descreva seu sonho em detalhes..."
              value={newDream.content}
              onChange={(e) => setNewDream({ ...newDream, content: e.target.value })}
              rows={8}
              className="w-full bg-gray-50 dark:bg-[#0E0F13] border-0 rounded-2xl px-4 py-3 text-[#111] dark:text-[#E3E3E3] placeholder-[#9CA3AF] mb-4 focus:ring-2 focus:ring-[#6366F1] outline-none transition-all resize-none"
            />

            <div className="mb-4">
              <p className="text-sm font-medium text-[#555] dark:text-[#9CA3AF] mb-3">Como você se sentiu?</p>
              <div className="flex gap-3">
                {(["happy", "neutral", "sad"] as const).map((mood) => {
                  const Icon = moodIcons[mood];
                  return (
                    <button
                      key={mood}
                      onClick={() => setNewDream({ ...newDream, mood })}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl transition-all ${
                        newDream.mood === mood
                          ? "bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white shadow-lg"
                          : "bg-gray-100 dark:bg-[#0E0F13] text-[#9CA3AF] hover:bg-gray-200 dark:hover:bg-gray-800"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-medium text-[#555] dark:text-[#9CA3AF] mb-3">Tags</p>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      newDream.tags.includes(tag)
                        ? "bg-[#6366F1] text-white"
                        : "bg-gray-100 dark:bg-[#0E0F13] text-[#9CA3AF] hover:bg-gray-200 dark:hover:bg-gray-800"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {analyzing && (
              <div className="bg-gradient-to-r from-[#6366F1]/10 to-[#A5B4FC]/10 rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-5 h-5 text-[#6366F1] animate-pulse" />
                  <p className="text-sm font-medium text-[#6366F1]">IA analisando seu sonho...</p>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-full animate-[progress_2s_ease-in-out]" />
                </div>
              </div>
            )}
          </div>
        </main>

        <style jsx>{`
          @keyframes progress {
            from {
              width: 0%;
            }
            to {
              width: 100%;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0E0F13]">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1C22]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#555] dark:text-[#9CA3AF] hover:text-[#6366F1] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            <h1 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Diário de Sonhos</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-24">
        <div className="space-y-4">
          {dreams.map((dream, index) => {
            const MoodIcon = moodIcons[dream.mood];
            return (
              <div
                key={dream.id}
                className={`bg-white dark:bg-[#1A1C22] rounded-[24px] p-5 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-[1.01] ${
                  mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
                }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                  animation: mounted ? "popIn 0.4s ease-out" : "none",
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{dream.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3]">{dream.title}</h3>
                      <MoodIcon className="w-5 h-5 text-[#6366F1]" />
                    </div>
                    <p className="text-sm text-[#9CA3AF] mb-3 line-clamp-2">{dream.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {dream.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-medium text-[#6366F1] bg-[#6366F1]/10 px-3 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs text-[#9CA3AF]">{dream.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <button
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white rounded-full p-4 shadow-2xl hover:shadow-[#6366F1]/50 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <Plus className="w-6 h-6" />
      </button>

      <style jsx global>{`
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(10px);
          }
          50% {
            transform: scale(1.02);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
