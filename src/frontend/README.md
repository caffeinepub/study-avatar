# Study Avatar - Android APK Build Guide

This guide explains how to build a debug APK of the Study Avatar app for Android devices from a clean checkout.

## Prerequisites

Before building the APK, ensure you have the following installed:

1. **Node.js and pnpm** - For building the web application
   ```bash
   # Verify Node.js installation
   node --version  # Should be v18 or higher
   
   # Install pnpm if not already installed
   npm install -g pnpm
   ```

2. **Java Development Kit (JDK) 17 or higher** - Required for Android builds
   ```bash
   # Verify Java installation
   java -version  # Should show version 17 or higher
   ```

3. **Android SDK** - Install via [Android Studio](https://developer.android.com/studio) or standalone SDK tools
   - Minimum SDK version: 22 (Android 5.1)
   - Target SDK version: 34 (Android 14)
   - Required SDK components:
     - Android SDK Platform 34
     - Android SDK Build-Tools 34.0.0
     - Android SDK Platform-Tools

4. **Environment Variables** - Set the following in your shell profile (~/.bashrc, ~/.zshrc, etc.):
   ```bash
   export ANDROID_HOME=$HOME/Android/Sdk
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
   ```

## Quick Build (Automated Script)

The easiest way to build the debug APK is using the provided build script:

