"use client";
import Link from "next/link";
import { motion } from "framer-motion";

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
    <div className="min-h-screen bg-cyber-bg p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-5xl font-bold text-cyber-primary cyber-text-glow mb-2">
              🎮 Game Center
            </h1>
            <p className="text-cyber-text-muted text-lg">
              Play games to earn coins and contribute to community repairs!
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2"
            >
              ← Back to Map
            </Link>
          </motion.div>
        </motion.div>

        {/* Games Grid - 2x2 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              {game.disabled ? (
                <div className="cyber-card p-8 rounded-xl border border-cyber-border/50 text-center cursor-not-allowed opacity-60">
                  <div className="text-6xl mb-4 opacity-50">{game.icon}</div>
                  <h3 className="text-2xl font-bold text-cyber-text-muted mb-3">
                    {game.title}
                  </h3>
                  <p className="text-cyber-text-muted mb-6">
                    {game.description}
                  </p>
                  <div className="flex items-center justify-center gap-2 text-cyber-text-muted">
                    <span>💰</span>
                    <span className="font-semibold">{game.reward}</span>
                  </div>
                </div>
              ) : (
                <Link href={game.href} className="block">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="cyber-card p-8 rounded-xl border border-cyber-primary/30 text-center cursor-pointer transition-all duration-300 hover:border-cyber-primary hover:shadow-lg hover:shadow-cyber-primary/20 group-hover:cyber-glow"
                  >
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {game.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-cyber-primary mb-3 group-hover:text-cyber-accent transition-colors duration-300">
                      {game.title}
                    </h3>
                    <p className="text-cyber-text-muted mb-6">
                      {game.description}
                    </p>
                    <div className="flex items-center justify-center gap-2 text-cyber-accent">
                      <span>💰</span>
                      <span className="font-semibold">{game.reward}</span>
                    </div>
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
          <div className="cyber-card p-6 rounded-xl border border-cyber-accent/30">
            <h3 className="text-xl font-bold text-cyber-accent mb-2">
              🏆 Earn While You Play
            </h3>
            <p className="text-cyber-text-muted">
              Every game completed contributes to real community repairs and earns you rewards!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
