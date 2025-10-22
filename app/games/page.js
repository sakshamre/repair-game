"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

export default function GamesMenu() {
  const games = [
    {
      id: "clicker",
      title: "Clicker Game",
      description: "Click 20 times to win coins",
      icon: "🎯",
      href: "/games/clicker",
      reward: "+10 coins",
      color: "cyber-primary"
    },
    {
      id: "memory",
      title: "Memory Game", 
      description: "Match 3 pairs to win coins",
      icon: "🧠",
      href: "/games/memory",
      reward: "+10 coins",
      color: "cyber-accent"
    },
    {
      id: "coming-soon-1",
      title: "Coming Soon",
      description: "More games in development",
      icon: "🚀",
      href: "#",
      reward: "TBA",
      color: "cyber-accent-2",
      disabled: true
    },
    {
      id: "coming-soon-2",
      title: "Coming Soon",
      description: "More games in development", 
      icon: "⚡",
      href: "#",
      reward: "TBA",
      color: "cyber-primary",
      disabled: true
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#0f0f1a] text-white flex flex-col items-center justify-center gap-6 p-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] via-[#FF00FF] to-[#6D28D9] mb-2">
              🎮 Game Center
            </h1>
            <p className="text-text-secondary text-lg">
              Play games to earn coins and contribute to community repairs!
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/">
              <Button className="flex items-center gap-2">
                🗺️ Back to Map
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {game.disabled ? (
                <Card className="p-8 text-center cursor-not-allowed opacity-60">
                  <div className="text-6xl mb-4 opacity-50">{game.icon}</div>
                  <h3 className="text-2xl font-bold text-text-secondary mb-3">
                    {game.title}
                  </h3>
                  <p className="text-text-secondary mb-6">
                    {game.description}
                  </p>
                  <div className="flex items-center justify-center gap-2 text-text-secondary">
                    <span>💰</span>
                    <span className="font-semibold">{game.reward}</span>
                  </div>
                </Card>
              ) : (
                <Link href={game.href} className="block">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card className="p-8 text-center cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-lg" style={{
                      borderColor: "rgba(0, 255, 255, 0.3)",
                      boxShadow: "0 0 20px rgba(0, 255, 255, 0.2)"
                    }}>
                      <div className="text-6xl mb-4 hover:scale-110 transition-transform duration-300">
                        {game.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-primary mb-3 hover:text-accent transition-colors duration-300">
                        {game.title}
                      </h3>
                      <p className="text-text-secondary mb-6">
                        {game.description}
                      </p>
                      <div className="flex items-center justify-center gap-2 text-accent">
                        <span>💰</span>
                        <span className="font-semibold">{game.reward}</span>
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Card className="p-6">
            <h3 className="text-xl font-bold text-accent mb-2">
              🏆 Earn While You Play
            </h3>
            <p className="text-text-secondary">
              Every game completed contributes to real community repairs and earns you rewards!
            </p>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
