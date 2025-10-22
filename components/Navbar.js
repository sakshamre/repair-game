// components/Navbar.js
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../lib/supabaseClient";
import Button from "./ui/Button";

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
    <AnimatePresence>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed top-0 left-0 right-0 z-40 rounded-2xl backdrop-blur-sm border border-accent-2/20 shadow-lg"
        style={{
          background: "linear-gradient(135deg, rgba(109, 40, 217, 0.05) 0%, rgba(255, 0, 255, 0.06) 50%, rgba(0, 255, 255, 0.04) 100%)",
          boxShadow: "0 0 30px rgba(109, 40, 217, 0.15)"
        }}
      >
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
            <motion.div
              key={coins}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5 }}
              className="hidden sm:flex items-center space-x-2 bg-background/50 border border-accent/30 rounded-full px-4 py-1 hover:bg-surface/70 transition-all duration-200"
            >
              <span className="text-accent font-bold text-lg" style={{
                textShadow: "0 0 10px rgba(255, 0, 255, 0.5)"
              }}>
                {coins}
              </span>
              <div className="text-accent">
                <CoinIcon />
              </div>
            </motion.div>
            <div className="md:hidden">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-text-primary rounded-lg hover:bg-surface/50 transition-all duration-200"
                aria-label="Toggle mobile menu"
              >
                <MenuIcon />
              </motion.button>
            </div>
            {username && (
              <Button
                variant="secondary"
                onClick={signOut}
                className="text-sm"
              >
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden pb-4"
            >
              <nav className="flex flex-col items-center space-y-2" role="menu">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.path}
                      className="relative px-4 py-3 text-lg font-medium transition-colors duration-300 text-text-secondary hover:text-primary rounded-lg hover:bg-surface/50 w-full text-center"
                      onClick={() => setIsOpen(false)}
                      role="menuitem"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
}
