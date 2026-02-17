# Specification

## Summary
**Goal:** Provide a downloadable Android debug APK for the current app and expose a web-only download entry point.

**Planned changes:**
- Add/confirm Android Capacitor wrapper build setup that produces a debug APK (min SDK 22) and can be installed/launched for testing.
- Add a prominent “Download Android APK” call-to-action on the landing page that downloads an .apk when viewed on the web, and hide/replace it when running inside the Android Capacitor app.
- Update README with copy/paste-ready Android build commands and the exact relative path to the generated debug APK artifact.

**User-visible outcome:** Web users see a “Download Android APK” button on the landing page to download an APK for testing; testers can install and open the debug APK on an Android device/emulator and see the app UI.
