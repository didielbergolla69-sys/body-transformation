# Release build notes

## Debug APK (CI default)
GitHub Actions runs `assembleDebug` and uploads the APK artifact.

## Release / AAB (buyer)
1. Create a keystore (`keytool -genkey ...`)
2. Configure `android/app/build.gradle` signingConfigs
3. `cd android && ./gradlew bundleRelease` for Play Store AAB
4. Bump `versionCode` / `versionName` on each store upload

App id: `com.progressfitt.app`  
Current marketing version: 3.1.0
