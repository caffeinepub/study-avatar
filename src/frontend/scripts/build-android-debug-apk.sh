#!/bin/bash

# Study Avatar - Android Debug APK Build Script
# This script builds a debug APK from a clean checkout

set -e  # Exit on error

echo "🚀 Starting Android Debug APK Build..."
echo ""

# Step 1: Install frontend dependencies
echo "📦 Step 1/5: Installing frontend dependencies..."
cd "$(dirname "$0")/.."
pnpm install
echo "✅ Dependencies installed"
echo ""

# Step 2: Build the web application
echo "🔨 Step 2/5: Building web application..."
pnpm run build:skip-bindings
echo "✅ Web app built to dist/"
echo ""

# Step 3: Sync Capacitor Android project
echo "🔄 Step 3/5: Syncing Capacitor Android project..."
npx cap sync android
echo "✅ Capacitor synced"
echo ""

# Step 4: Build debug APK with Gradle
echo "🤖 Step 4/5: Building Android debug APK..."
cd android
./gradlew assembleDebug
echo "✅ Debug APK built"
echo ""

# Step 5: Copy APK to public downloads folder
echo "📋 Step 5/5: Copying APK to downloads folder..."
cd ..
mkdir -p public/downloads
cp android/app/build/outputs/apk/debug/app-debug.apk public/downloads/study-avatar-debug.apk
echo "✅ APK copied to public/downloads/study-avatar-debug.apk"
echo ""

echo "🎉 Build complete!"
echo ""
echo "📍 APK Location:"
echo "   - Build output: frontend/android/app/build/outputs/apk/debug/app-debug.apk"
echo "   - Web download: frontend/public/downloads/study-avatar-debug.apk"
echo ""
echo "📱 Next steps:"
echo "   1. Transfer the APK to your Android device"
echo "   2. Enable 'Install from Unknown Sources' in device settings"
echo "   3. Install the APK"
echo "   4. Launch Study Avatar!"
echo ""
