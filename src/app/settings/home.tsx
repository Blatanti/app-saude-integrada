"use client";

import { useState } from "react";
import { 
  User, 
  Bell, 
  Lock, 
  Palette, 
  Globe, 
  Crown, 
  HelpCircle, 
  ChevronRight,
  Moon,
  Sun,
  LogOut
} from "lucide-react";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);

  const settingsGroups = [
    {
      title: "Conta",
      items: [
        { icon: User, label: "Perfil", description: "Editar informações pessoais" },
        { icon: Crown, label: "Premium", description: "Desbloquear recursos exclusivos", badge: "Pro" },
      ]
    },
    {
      title: "Preferências",
      items: [
        { icon: Bell, label: "Notificações", description: "Gerenciar alertas e lembretes" },
        { icon: Palette, label: "Aparência", description: "Personalizar tema e cores" },
        { icon: Globe, label: "Idioma", description: "Português (Brasil)" },
      ]
    },
    {
      title: "Privacidade e Segurança",
      items: [
        { icon: Lock, label: "Privacidade", description: "Controlar dados e permissões" },
      ]
    },
    {
      title: "Suporte",
      items: [
        { icon: HelpCircle, label: "Ajuda e Suporte", description: "Central de ajuda e FAQ" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pb-24">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Configurações</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Personalize sua experiência
        </p>
      </div>

      {/* User Profile Card */}
      <div className="px-6 pt-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white">Usuário VitalFlow</h2>
              <p className="text-indigo-100 text-sm">usuario@email.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="px-6 mt-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Sun className="w-5 h-5 text-orange-500" />
              )}
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Modo Escuro</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {darkMode ? "Ativado" : "Desativado"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                darkMode ? "bg-indigo-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Settings Groups */}
      <div className="px-6 mt-6 space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-2">
              {group.title}
            </h3>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden">
              {group.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                    itemIndex !== group.items.length - 1
                      ? "border-b border-gray-100 dark:border-gray-700"
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {item.label}
                        </p>
                        {item.badge && (
                          <span className="px-2 py-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-6 mt-6 mb-6">
        <button className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl p-4 font-medium flex items-center justify-center space-x-2 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sair da Conta</span>
        </button>
      </div>

      {/* App Version */}
      <div className="text-center pb-6">
        <p className="text-xs text-gray-400 dark:text-gray-600">
          VitalFlow v1.0.0
        </p>
      </div>
    </div>
  );
}
