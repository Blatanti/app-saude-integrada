"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import * as Switch from "@radix-ui/react-switch";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState({
    sleep: true,
    movement: false,
    nutrition: true,
    wellness: true,
  });

  const toggleNotification = (key: string) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const notificationItems = [
    {
      key: "sleep",
      label: "Sono: hora de dormir",
      description: "Lembrete para preparar-se para dormir",
    },
    {
      key: "movement",
      label: "Movimento: lembretes de treino",
      description: "Notificações para sessões de exercício",
    },
    {
      key: "nutrition",
      label: "Nutrição: registrar refeições",
      description: "Lembretes para registrar suas refeições",
    },
    {
      key: "wellness",
      label: "Bem-estar: check-in emocional",
      description: "Diários check-ins para seu bem-estar",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <Link href="/settings">
          <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mt-2">Notificações</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {notificationItems.map((item, index) => (
          <motion.div
            key={item.key}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
              </div>
              <Switch.Root
                checked={notifications[item.key]}
                onCheckedChange={() => toggleNotification(item.key)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications[item.key] ? "bg-indigo-600" : "bg-gray-300 dark:bg-gray-600"
                }`}
              >
                <Switch.Thumb
                  className={`block w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                    notifications[item.key] ? "translate-x-6" : "translate-x-1"
                  }`}
                  asChild
                >
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </Switch.Thumb>
              </Switch.Root>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}