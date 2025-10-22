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
      <GoogleMapView />
    </motion.div>
  );
}
