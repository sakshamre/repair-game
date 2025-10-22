// app/page.js
"use client";
import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";

const GoogleMapView = dynamic(() => import("../components/GoogleMapView"), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />
      <GoogleMapView />
    </>
  );
}
