"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../../../lib/supabaseClient";
import Link from "next/link";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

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
              🧠 Memory Game
            </h1>
            <p className="text-text-secondary text-lg">
              Match 3 pairs to win 10 coins!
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
            <h2 className="text-3xl font-bold text-accent mb-8">
              Memory Match — 3 pairs
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-md mx-auto" role="grid" aria-label="Memory game cards">
              {cards.map((c, i) => (
                <motion.button
                  key={i}
                  onClick={() => flip(i)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={matched.includes(i)}
                  className={`h-20 flex items-center justify-center text-3xl font-bold rounded-xl transition-all duration-200 border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 min-h-[44px] min-w-[44px] ${
                    matched.includes(i)
                      ? 'bg-green-500/20 border-green-500 text-white cursor-not-allowed'
                      : flipped.includes(i)
                      ? 'bg-primary/20 border-primary text-white'
                      : 'bg-accent/20 border-accent text-white hover:border-primary hover:bg-primary/10'
                  }`}
                  style={{
                    boxShadow: matched.includes(i)
                      ? '0 0 15px rgba(0, 255, 0, 0.4)'
                      : flipped.includes(i)
                      ? '0 0 20px rgba(0, 255, 255, 0.4)'
                      : '0 0 10px rgba(255, 0, 255, 0.3)'
                  }}
                  animate={matched.includes(i) ? {
                    scale: [1, 1.2, 1],
                    rotateY: [0, 360]
                  } : {}}
                  transition={{ duration: 0.5 }}
                  aria-label={`Card ${i + 1}: ${flipped.includes(i) || matched.includes(i) ? c : 'hidden'}`}
                  role="gridcell"
                >
                  {flipped.includes(i) || matched.includes(i) ? c : "?"}
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>

        <AnimatePresence>
          {matched.length === cards.length && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
              role="status"
              aria-live="polite"
              aria-label="Game completed successfully"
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
                  aria-hidden="true"
                >
                  🎉
                </motion.div>
                <p className="text-green-400 text-xl font-semibold">
                  🏆 You matched all pairs! +10 coins earned!
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
