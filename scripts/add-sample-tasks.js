// Script to add sample tasks to your Supabase database
// Run this with: node scripts/add-sample-tasks.js

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const sampleTasks = [
  {
    name: "Fix Park Bench",
    lat: 28.6139,
    lng: 77.2090,
    required_points: 100,
    current_points: 0,
    status: "open"
  },
  {
    name: "Repair Street Light",
    lat: 28.6145,
    lng: 77.2095,
    required_points: 150,
    current_points: 0,
    status: "open"
  },
  {
    name: "Clean Playground",
    lat: 28.6140,
    lng: 77.2100,
    required_points: 75,
    current_points: 0,
    status: "open"
  },
  {
    name: "Fix Sidewalk",
    lat: 28.6142,
    lng: 77.2085,
    required_points: 200,
    current_points: 0,
    status: "open"
  },
  {
    name: "Plant Trees",
    lat: 28.6148,
    lng: 77.2105,
    required_points: 120,
    current_points: 0,
    status: "open"
  }
];

async function addSampleTasks() {
  try {
    console.log('Adding sample tasks...');
    
    const { data, error } = await supabase
      .from('tasks')
      .insert(sampleTasks)
      .select();

    if (error) {
      console.error('Error adding tasks:', error);
    } else {
      console.log('✅ Successfully added', data.length, 'sample tasks!');
      console.log('Tasks added:', data.map(t => t.name));
    }
  } catch (err) {
    console.error('Script error:', err);
  }
}

addSampleTasks();
