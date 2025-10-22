"use client";
import { useEffect, useState } from "react";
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
    <div style={{padding:20}}>
      <div style={{ marginBottom: 20 }}>
        <Link href="/games" style={{ padding: "8px 16px", background: "#007bff", color: "white", textDecoration: "none", borderRadius: "4px" }}>
          ← Back to Games
        </Link>
      </div>
      <h2>Memory Match — 3 pairs</h2>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3,80px)", gap:10, marginTop: 20}}>
        {cards.map((c,i)=>(
          <div 
            key={i} 
            onClick={()=>flip(i)} 
            style={{
              height:80, 
              display:"flex", 
              alignItems:"center", 
              justifyContent:"center", 
              background: flipped.includes(i) || matched.includes(i) ? "#e3f2fd" : "#f5f5f5",
              fontSize:24,
              border: "2px solid #ddd",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            {flipped.includes(i) || matched.includes(i) ? c : "?"}
          </div>
        ))}
      </div>
      {matched.length === cards.length && (
        <p style={{ color: "#28a745", fontSize: "16px", marginTop: "20px" }}>
          🏆 You matched all pairs! +10 coins earned!
        </p>
      )}
    </div>
  );
}
