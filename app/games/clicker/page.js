"use client";
import { useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import Link from "next/link";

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
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
        <Link href="/games" style={{ padding: "8px 16px", background: "#007bff", color: "white", textDecoration: "none", borderRadius: "4px" }}>
          ← Back to Games
        </Link>
      </div>
      <h2>Click 20 times to win 10 coins</h2>
      <button 
        onClick={clickMe}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          background: done ? "#28a745" : "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: done ? "not-allowed" : "pointer",
          marginBottom: "10px"
        }}
        disabled={done}
      >
        {done ? "✅ Completed!" : "Click me!"}
      </button>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>{count}/20</p>
      {done && <p style={{ color: "#28a745", fontSize: "16px" }}>🏆 You won 10 coins — check your wallet on the map!</p>}
    </div>
  );
}
