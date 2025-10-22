// components/Navbar.js
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Navbar() {
  const [coins, setCoins] = useState(0);
  const [username, setUsername] = useState(null);

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const user = session.user;
        const { data } = await supabase.from("players").select("coins, username").eq("id", user.id).single();
        if (data) {
          setCoins(data.coins || 0);
          setUsername(data.username || user.email);
        }
      } else {
        setCoins(0);
        setUsername(null);
      }
    }
    load();
    const { data: sub } = supabase.auth.onAuthStateChange((_event, _session) => load());
    return () => sub?.subscription?.unsubscribe?.();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/profile";
  }

      return (
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem 2rem",
          background: "linear-gradient(135deg, var(--primary-600), var(--primary-700))",
          color: "white",
          boxShadow: "var(--shadow-lg)",
          borderBottom: "1px solid var(--primary-200)",
          position: "sticky",
          top: 0,
          zIndex: 100
        }}>
      <div style={{
        fontWeight: "700",
        fontSize: "1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem"
      }}>
        🔧 RepairGame
      </div>
      
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              background: "rgba(255, 255, 255, 0.15)",
              padding: "0.75rem 1.25rem",
              borderRadius: "2rem",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "var(--shadow-sm)"
            }}>
              <span style={{ fontSize: "1.25rem" }}>💰</span>
              <span style={{ fontWeight: "600", fontSize: "1rem" }}>{coins} coins</span>
            </div>
        
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <Link href="/games" style={{
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.75rem",
                transition: "all 0.2s ease",
                fontWeight: "500",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                fontSize: "0.875rem"
              }}>🎮 Games</Link>
              <Link href="/leaderboards" style={{
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.75rem",
                transition: "all 0.2s ease",
                fontWeight: "500",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                fontSize: "0.875rem"
              }}>🏆 Leaderboards</Link>
              <Link href="/admin" style={{
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.75rem",
                transition: "all 0.2s ease",
                fontWeight: "500",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                fontSize: "0.875rem"
              }}>🔧 Admin</Link>
              <Link href="/profile" style={{
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1.25rem",
                borderRadius: "0.75rem",
                transition: "all 0.2s ease",
                fontWeight: "500",
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                fontSize: "0.875rem"
              }}>⚙️ Profile</Link>
              {username && (
                <button
                  onClick={signOut}
                  style={{
                    background: "rgba(255, 255, 255, 0.15)",
                    color: "white",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "0.75rem",
                    cursor: "pointer",
                    fontWeight: "500",
                    transition: "all 0.2s ease",
                    fontSize: "0.875rem",
                    boxShadow: "var(--shadow-sm)"
                  }}
                >
                  Logout
                </button>
              )}
        </div>
      </div>
    </div>
  );
}
