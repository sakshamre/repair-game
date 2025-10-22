// components/Navbar.js
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabaseClient";

const CoinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8"></circle><line x1="3" y1="12" x2="21" y2="12"></line><line x1="12" y1="3" x2="12" y2="21"></line>
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const navLinks = [
  { path: '/', name: 'Map' },
  { path: '/leaderboards', name: 'Leaderboard' },
  { path: '/games', name: 'Games' },
  { path: '/admin', name: 'Admin' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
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
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface/80 backdrop-blur-lg border-b border-primary/20 shadow-lg shadow-black/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-3xl font-bold text-primary animate-pulse-glow">
            SCAYN
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path} 
                className="relative px-3 py-2 text-lg font-medium transition-colors duration-300 text-text-secondary hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-background/50 border border-accent/30 rounded-full px-4 py-1">
              <span className="text-accent font-bold">{coins}</span>
              <CoinIcon />
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-text-primary">
                <MenuIcon />
              </button>
            </div>
            {username && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={signOut}
                className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-primary hover:bg-surface/50 transition-all duration-200 border border-primary/30 hover:border-primary/50"
              >
                Logout
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden pb-4">
          <nav className="flex flex-col items-center space-y-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path} 
                className="relative px-3 py-2 text-lg font-medium transition-colors duration-300 text-text-secondary hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
