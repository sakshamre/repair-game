import Link from "next/link";
import GoogleMapView from "../components/GoogleMapView";

export default function Home() {
  return (
    <div className="relative h-[calc(100vh-80px)] bg-background">
      <GoogleMapView />
    </div>
  );
}
