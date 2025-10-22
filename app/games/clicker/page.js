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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#0f0f1a] text-white flex flex-col items-center justify-center p-8"
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-8 flex-wrap gap-4"
        >
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] via-[#FF00FF] to-[#6D28D9] mb-2">
              🎯 Clicker Game
            </h1>
            <p className="text-text-secondary text-lg">
              Click the button 20 times to win 10 coins!
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/games">
              <Button className="flex items-center gap-2">
                🕹️ Back to Games
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Game Area */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-12 text-center">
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

            <motion.h2
              className="text-6xl font-bold text-primary mb-6"
              style={{
                textShadow: "0 0 20px rgba(0, 255, 255, 0.5)"
              }}
              key={count}
              animate={{
                scale: [1, 1.1, 1],
                textShadow: ["0 0 20px rgba(0, 255, 255, 0.5)", "0 0 30px rgba(0, 255, 255, 0.8)", "0 0 20px rgba(0, 255, 255, 0.5)"]
              }}
              transition={{ duration: 0.3 }}
            >
              {count} / 20
            </motion.h2>

            <p className="text-2xl text-text-secondary mb-8">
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
                className="text-2xl font-bold px-12 py-6"
              >
                {done ? "✅ Completed!" : "🎯 Click Me!"}
              </Button>
            </motion.div>
          </Card>
        </motion.div>

        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <Card className="p-6 text-center border-2" style={{
                borderColor: "#00FF00",
                background: "rgba(0, 255, 0, 0.1)",
                boxShadow: "0 0 20px rgba(0, 255, 0, 0.4)"
              }}>
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 0.8, repeat: 2 }}
                  className="text-4xl mb-4"
                >
                  🎉
                </motion.div>
                <p className="text-green-400 text-xl font-semibold">
                  🏆 You won 10 coins — check your wallet on the map!
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
