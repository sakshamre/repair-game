# 🎮 Repair Game - Setup Guide

## 🚀 Quick Start

### 1. Environment Setup

Create a `.env.local` file in the root directory with your Supabase credentials:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Database Schema (Supabase)

Run these SQL commands in your Supabase SQL editor:

```sql
-- Players table
CREATE TABLE players (
  id UUID PRIMARY KEY,
  email TEXT,
  username TEXT,
  coins BIGINT DEFAULT 0,
  total_earned BIGINT DEFAULT 0
);

-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  required_points BIGINT NOT NULL,
  current_points BIGINT DEFAULT 0,
  status TEXT DEFAULT 'open',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Contributions table
CREATE TABLE contributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID REFERENCES players(id),
  task_id UUID REFERENCES tasks(id),
  amount INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample tasks
INSERT INTO tasks (name, lat, lng, required_points) VALUES
('Fix Park Bench', 28.6139, 77.2090, 100),
('Repair Street Light', 28.6145, 77.2095, 150),
('Clean Playground', 28.6140, 77.2100, 75);
```

### 3. Install Dependencies & Run

```bash
npm install
npm run dev
```

## 🎯 Game Flow

1. **Sign Up/Login** → Creates player record automatically
2. **Map View** → See tasks, contribute coins
3. **Play Games** → Earn coins (10 per game)
4. **Leaderboards** → See top players and contributors

## 🔧 Features Implemented

✅ **Authentication**: Sign up/login with automatic player creation  
✅ **Map Interface**: Leaflet map with custom repair markers  
✅ **Task System**: Contribute coins to complete public tasks  
✅ **Mini-Games**: Clicker and Memory games that award coins  
✅ **Wallet System**: Real-time coin balance in navbar  
✅ **Leaderboards**: Global and per-task contributor rankings  
✅ **Responsive Design**: Clean, modern UI  

## 🎮 How to Play

1. **Sign up** at `/profile`
2. **Play games** at `/games` to earn coins
3. **Return to map** and click task markers
4. **Contribute coins** to help complete tasks
5. **Check leaderboards** to see your ranking

## 🛠️ Technical Stack

- **Next.js 15** - React framework
- **Supabase** - Database & authentication
- **Leaflet** - Interactive maps
- **Tailwind CSS** - Styling
- **React Leaflet** - Map components

## 📱 Pages

- `/` - Main map (home)
- `/profile` - Authentication
- `/games` - Game selection
- `/games/clicker` - Clicker game
- `/games/memory` - Memory game  
- `/leaderboards` - Rankings

## 🔍 Troubleshooting

**Map not loading?** Check that Leaflet CSS is imported (already done in layout.js)

**Markers not showing?** Verify `/public/rpa.png` exists

**Database errors?** Ensure Supabase tables are created and RLS policies allow access

**Authentication issues?** Check Supabase project settings and environment variables
