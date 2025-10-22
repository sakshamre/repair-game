// app/layout.js
import "./globals.css";
import ErrorBoundary from "../components/ErrorBoundary";

export const metadata = { 
  title: "SCAYN - Cyber-Neon Civic Engagement",
  description: "Join the community in fixing local issues through gamified civic engagement with cyber-neon aesthetics",
  keywords: "civic engagement, community repair, gamification, local issues, cyber-neon",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-cyber bg-cyber-bg text-cyber-text">
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
