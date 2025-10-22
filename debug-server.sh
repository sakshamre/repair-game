#!/bin/bash

# Debug script for Next.js server
echo "🔍 Starting Next.js server with timeout and logging..."

# Kill any existing Next.js processes
pkill -f "next dev" 2>/dev/null || true

# Clear Next.js cache
rm -rf .next 2>/dev/null || true

# Start server in background and capture PID
npm run dev > server.log 2>&1 &
SERVER_PID=$!

echo "📝 Server PID: $SERVER_PID"
echo "📝 Log file: server.log"

# Wait for server to start (max 15 seconds)
echo "⏳ Waiting for server to start (max 15 seconds)..."
for i in {1..15}; do
    if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null | grep -q "200\|404"; then
        echo "✅ Server is running on http://localhost:3000"
        echo "📊 Status: $(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)"
        break
    elif curl -s -o /dev/null -w "%{http_code}" http://localhost:3001 2>/dev/null | grep -q "200\|404"; then
        echo "✅ Server is running on http://localhost:3001"
        echo "📊 Status: $(curl -s -o /dev/null -w "%{http_code}" http://localhost:3001)"
        break
    fi
    echo "⏳ Waiting... ($i/15)"
    sleep 1
done

# Check if server is still running
if ! kill -0 $SERVER_PID 2>/dev/null; then
    echo "❌ Server process died. Checking logs..."
    echo "📋 Last 20 lines of server.log:"
    tail -20 server.log
    exit 1
fi

# Show recent logs
echo "📋 Recent server logs:"
tail -10 server.log

echo "🔍 Server is running. Press Ctrl+C to stop."
wait $SERVER_PID
