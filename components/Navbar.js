// components/Navbar.js
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient";

// NavLink Component
function NavLink({ href, label, icon, isActive = false }) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`px-4 py-2 rounded-lg transition-all duration-200 ${
          isActive 
            ? 'text-cyber-primary cyber-text-glow border-b-2 border-cyber-primary' 
            : 'text-cyber-text-muted hover:text-cyber-primary hover:bg-cyber-bg/50'
        }`}
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
      </motion.div>
    </Link>
  );
}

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
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-cyber-bg/95 backdrop-blur-md border-b border-cyber-primary/20 px-8 py-4"
    >
      <div className="flex items-center justify-between">
        {/* SCAYN Brand */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <div className="text-3xl font-bold text-cyber-primary cyber-text-glow">
            SCAYN
          </div>
        </motion.div>
      
        {/* Navigation and User Info */}
        <div className="flex items-center gap-6">
          {/* Coins Display */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-4 py-2 rounded-full cyber-card border border-cyber-primary/30"
          >
            <span className="text-xl">💰</span>
            <span className="font-semibold text-cyber-primary">{coins}</span>
          </motion.div>
        
          {/* Navigation Links */}
          <div className="flex items-center gap-3">
            <NavLink href="/" label="Map" icon="🗺️" />
            <NavLink href="/leaderboards" label="Leaderboard" icon="🏆" />
            <NavLink href="/games" label="Games" icon="🎮" />
            <NavLink href="/admin" label="Admin" icon="🔧" />
          </div>

          {/* Profile/Logout */}
          {username && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={signOut}
              className="px-4 py-2 rounded-lg text-sm font-medium text-cyber-text-muted hover:text-cyber-primary hover:bg-cyber-bg/50 transition-all duration-200 border border-cyber-border/50 hover:border-cyber-primary/50"
            >
              Logout
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
