"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, Activity, Image } from "lucide-react";
import Link from "next/link";

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState({
    camera: "Permitido",
    movement: "Negado",
    gallery: "Permitido",
  });

  const permissionItems = [
    {
      key: "camera",
      icon: Camera,
      label: "Câmera",
      description: "Para análises faciais e fotos",
    },
    {
      key: "movement",
      icon: Activity,
      label: "Movimento",
      description: "Para rastrear atividade física",
    },
    {
      key: "gallery",
      icon: Image,
      label: "Galeria",
      description: "Para acessar suas fotos",
    },
  ];

  const handleManage = (key: string) => {
    // Simulate managing permission
    setPermissions((prev) => ({
      ...prev,
      [key]: prev[key] === "Permitido" ? "Negado" : "Permitido",
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <Link href="/settings">
          <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mt-2">Permissões</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {permissionItems.map((item, index) => (
          <motion.div
            key={item.key}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                  <p
                    className={`text-xs mt-1 ${
                      permissions[item.key] === "Permitido" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    Status: {permissions[item.key]}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleManage(item.key)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Gerenciar
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}