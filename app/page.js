// app/page.js
"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const GoogleMapView = dynamic(() => import("../components/GoogleMapView"), { ssr: false });

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-cyber-bg"
    >
      <Navbar />
      <div className="relative">
        <GoogleMapView />
        
        {/* Hero Section Overlay */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute top-20 left-8 z-10 max-w-md"
        >
          <div className="cyber-card p-6 rounded-xl border border-cyber-primary/30">
            <h1 className="text-3xl font-bold text-cyber-primary cyber-text-glow mb-3">
              Welcome to SCAYN
            </h1>
            <p className="text-cyber-text-muted mb-4">
              Join the cyber-neon revolution of civic engagement. Report issues, earn coins, and make your community glow!
            </p>
            <div className="flex items-center gap-3 text-sm text-cyber-accent">
              <span>🎮</span>
              <span>Gamified</span>
              <span>•</span>
              <span>🏆</span>
              <span>Rewards</span>
              <span>•</span>
              <span>⚡</span>
              <span>Instant</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
