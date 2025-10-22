"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../../../lib/supabaseClient";
import Link from "next/link";

export default function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const symbols = ["🍎","🍌","🍇"];
    const deck = [...symbols, ...symbols].sort(()=>Math.random()-0.5);
    setCards(deck);
  }, []);

  function flip(i) {
    if (flipped.includes(i) || matched.includes(i)) return;
    const newFlipped = [...flipped, i];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      const [a,b] = newFlipped;
      if (cards[a] === cards[b]) {
        setMatched([...matched, a, b]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) award();
      } else {
        setTimeout(()=>setFlipped([]), 700);
      }
    }
  }

  async function award() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Log in first.");
    const { data: pl } = await supabase.from("players").select("*").eq("id", user.id).single();
    await supabase.from("players").update({ coins: (pl.coins || 0) + 10, total_earned: (pl.total_earned || 0) + 10}).eq("id", user.id);
    alert("Matched all! +10 coins");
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
              🧠 Memory Game
            </h1>
            <p className="text-cyber-text-muted text-lg">
              Match 3 pairs to win 10 coins!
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
          <h2 className="text-3xl font-bold text-cyber-accent mb-8">
            Memory Match — 3 pairs
          </h2>
          
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
            {cards.map((c, i) => (
              <motion.div
                key={i}
                onClick={() => flip(i)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`h-20 flex items-center justify-center text-3xl font-bold rounded-xl cursor-pointer transition-all duration-200 ${
                  matched.includes(i)
                    ? 'bg-green-500 text-white cursor-not-allowed'
                    : flipped.includes(i)
                    ? 'bg-gradient-to-r from-cyber-primary to-cyber-accent text-white'
                    : 'bg-gradient-to-r from-cyber-accent-2 to-purple-600 text-white hover:shadow-lg'
                }`}
                style={{
                  boxShadow: matched.includes(i) 
                    ? 'none' 
                    : flipped.includes(i)
                    ? '0 0 20px rgba(0, 255, 255, 0.4)'
                    : '0 0 15px rgba(109, 40, 217, 0.4)'
                }}
              >
                {flipped.includes(i) || matched.includes(i) ? c : "?"}
              </motion.div>
            ))}
          </div>
          
          {matched.length === cards.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 p-4 bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500 rounded-lg"
            >
              <p className="text-green-400 text-xl font-semibold">
                🏆 You matched all pairs! +10 coins earned!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
