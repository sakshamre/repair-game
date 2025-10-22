"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../../lib/supabaseClient";
import Link from "next/link";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function ClickerGame() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  async function clickMe() {
    if (done) return;
    const next = count + 1;
    setCount(next);
    if (next >= 20) {
      setDone(true);
      await award();
    }
  }

  async function award() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Log in from Profile first.");
    // update player's coins and total_earned
    const { data: pl } = await supabase.from("players").select("*").eq("id", user.id).single();
    await supabase.from("players").update({ coins: (pl.coins || 0) + 10, total_earned: (pl.total_earned || 0) + 10 }).eq("id", user.id);
    alert("You earned 10 coins!");
  }

  return (
    <div className="min-h-screen bg-cyber-bg p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-5xl font-bold text-cyber-primary cyber-text-glow mb-2">
              🎯 Clicker Game
            </h1>
            <p className="text-cyber-text-muted text-lg">
              Click the button 20 times to win 10 coins!
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/games"
              className="px-6 py-3 bg-gradient-to-r from-cyber-primary to-cyber-accent text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyber-primary/25 flex items-center gap-2"
            >
              ← Back to Games
            </Link>
          </motion.div>
        </motion.div>

        {/* Game Area */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="cyber-card p-12 rounded-xl border border-cyber-primary/30 text-center"
        >
          <motion.div 
            animate={{ 
              scale: done ? [1, 1.2, 1] : [1, 1.05, 1],
              rotate: done ? [0, 5, -5, 0] : 0
            }}
            transition={{ duration: 0.5, repeat: done ? 0 : Infinity }}
            className="text-8xl mb-8"
          >
            {done ? "🎉" : "🎯"}
          </motion.div>
          
          <h2
            className="text-6xl font-bold text-primary mb-6"
            style={{ textShadow: "0 0 20px rgba(0, 255, 255, 0.5)" }}
            aria-live="polite"
            aria-label={`Click count: ${count} out of 20`}
          >
            {count} / 20
          </h2>

          <p className="text-2xl text-text-secondary mb-8" aria-live="polite">
            {done ? "🎉 Congratulations! You earned 10 coins!" : "Click the button below to start earning!"}
          </p>
          
          <motion.div
            whileHover={{ scale: done ? 1 : 1.05 }}
            whileTap={{ scale: done ? 1 : 0.95 }}
          >
            <Button
              onClick={clickMe}
              disabled={done}
              size="lg"
              className={`text-2xl font-bold px-12 py-6 ${
                done
                  ? 'opacity-70 cursor-not-allowed'
                  : ''
              }`}
              aria-label={done ? "Game completed" : `Click to progress (${count}/20)`}
            >
              {done ? "✅ Completed!" : "🎯 Click Me!"}
            </Button>
          </motion.div>
          
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 p-4 bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500 rounded-lg"
            >
              <p className="text-green-400 text-lg font-semibold">
                🏆 You won 10 coins — check your wallet on the map!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
