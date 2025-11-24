"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Crown, Zap, Shield, BarChart3, Headphones } from "lucide-react";
import Link from "next/link";

export default function PremiumPage() {
  const benefits = [
    {
      icon: Zap,
      label: "Análises ilimitadas",
      description: "Use todos os recursos sem limites",
    },
    {
      icon: Shield,
      label: "Suporte prioritário",
      description: "Atendimento rápido e dedicado",
    },
    {
      icon: BarChart3,
      label: "Relatórios avançados",
      description: "Insights detalhados sobre seu progresso",
    },
    {
      icon: Headphones,
      label: "Meditações exclusivas",
      description: "Acesso a conteúdo premium",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900 dark:to-indigo-900">
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <Link href="/settings">
          <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mt-2">Assinatura Premium</h1>
      </div>

      <div className="px-6 py-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl p-8 shadow-2xl text-white mb-8"
          whileHover={{ scale: 1.02 }}
        >
          <div className="text-center">
            <Crown className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">VitalFlow Premium</h2>
            <p className="text-purple-100 mb-4">Eleve seu bem-estar para o próximo nível</p>
            <div className="text-3xl font-bold mb-4">R$ 9,99/mês</div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 font-bold py-3 px-8 rounded-xl shadow-lg"
            >
              Assinar Agora
            </motion.button>
          </div>
        </motion.div>

        <div className="space-y-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg flex items-center space-x-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-xl flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{benefit.label}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}