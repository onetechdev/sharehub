# 📱 ShareHub - Cikakken Termux Build Guide
# =========================================
# Wayar: Huawei BLL-L21 | Android 8.0 | 4GB RAM
# =========================================

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 1: SHIRYA TERMUX
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Update packages
pkg update && pkg upgrade -y

# Install tools masu muhimmanci
pkg install -y nodejs git openjdk-17 gradle

# Tabbatar versions suna aiki
node --version     # Dole ya nuna v18+
npm --version      # Dole ya nuna 9+
java --version     # Dole ya nuna 17
git --version


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 2: FIREBASE SETUP
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 1. Je zuwa: https://console.firebase.google.com
# 2. Click "Add Project" → suna "sharehub"
# 3. Enable Google Analytics (optional)
# 4. Click "Add App" → zaɓi </> (Web)
# 5. Register app → kwafa firebaseConfig
# 6. Je zuwa Authentication → Sign-in method → Enable Google
# 7. Je zuwa Firestore Database → Create database → Start in test mode
# 8. Je zuwa Storage → Get started → Start in test mode

# Bude file din config:
# nano sharehub/src/firebase.js
# Maye wannan da config dinka:
#   apiKey: "YOUR_API_KEY"  ← maye da naka
#   authDomain: "..."       ← maye da naka
#   projectId: "..."        ← maye da naka
#   etc.


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 3: GITHUB SETUP
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Saita git identity dinka
git config --global user.name "Sunanka"
git config --global user.email "emaildinka@gmail.com"

# Je zuwa github.com → New Repository → suna: "sharehub"
# Kama private ko public (zaɓinka)

# Push project zuwa GitHub
cd sharehub
git init
git add .
git commit -m "🚀 Initial commit - ShareHub Social App"
git branch -M main
git remote add origin https://github.com/USERNAME/sharehub.git
git push -u origin main

# Idan ya tambaye ka password → amfani da Personal Access Token
# GitHub → Settings → Developer settings → Personal access tokens → Generate new token


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 4: GINA APK (Hanya 2)
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### === HANYA A: Capacitor (Mafi Kyau) ===

# Install dependencies
npm install

# Build React app
npm run build

# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Initialize Capacitor
npx cap init ShareHub com.sharehub.app --web-dir build

# Add Android
npx cap add android

# Copy web build zuwa Android
npx cap sync android

# Build APK a Termux
cd android
chmod +x gradlew
./gradlew assembleRelease

# APK yana a:
# android/app/build/outputs/apk/release/app-release-unsigned.apk


### === HANYA B: GitHub Actions (Mafi Sauƙi) ===
# Push code zuwa GitHub → GitHub zai gina APK kai tsaye
# Duba .github/workflows/build.yml a cikin project


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 5: SIGN APK (Required)
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Generate keystore (yi wannan sau daya)
keytool -genkey -v \
  -keystore sharehub.keystore \
  -alias sharehub \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# Sign APK
jarsigner -verbose \
  -sigalg SHA256withRSA \
  -digestalg SHA-256 \
  -keystore sharehub.keystore \
  android/app/build/outputs/apk/release/app-release-unsigned.apk \
  sharehub

# Align APK (Optional amma kyau)
# zipalign -v 4 app-release-unsigned.apk ShareHub.apk

# Final APK: ShareHub.apk ← wannan aika wa abokanka!


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATAKI 6: RABA APK ZUWA ABOKANKA
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Option A: Firebase App Distribution
npm install -g firebase-tools
firebase login
firebase appdistribution:distribute ShareHub.apk \
  --app YOUR_FIREBASE_APP_ID \
  --groups "testers"

# Option B: Upload zuwa GitHub Releases
# GitHub repo → Releases → Draft new release → Upload APK

# Option C: Upload APK zuwa Google Drive / Telegram
# Share link → Aboki ya danna → Download a browser

# Option D: Aika ta WhatsApp kai tsaye (idan kasa da 100MB)


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## YADDA ABOKI ZAI INSTALL APK
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 1. Danna link din download
# 2. Browser zai sauke APK file
# 3. Je Settings → Security → Unknown Sources → Enable
# 4. Bude Files app → Downloads → danna APK
# 5. Install → Open → Done! ✅

# NOTE: Aboki dole ya enable "Install from unknown sources"
# Settings → Apps → Special app access → Install unknown apps → Browser → Allow


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## FIREBASE DEPLOY (Optional)
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Deploy Security Rules
firebase deploy --only firestore:rules
firebase deploy --only storage:rules

# Deploy Web App (hosting)
firebase deploy --only hosting


## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## MATSALOLI DA MAFITA
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# ❌ "Out of memory" a Termux
# ✅ Mafita: export NODE_OPTIONS="--max-old-space-size=512"
#    npm run build

# ❌ Java not found
# ✅ pkg install openjdk-17

# ❌ Gradle build failed
# ✅ cd android && ./gradlew clean && ./gradlew assembleDebug

# ❌ Google Login baya aiki a APK
# ✅ Firebase Console → Authentication → Authorized domains
#    Ƙara: localhost, YOUR_PROJECT.web.app

# ❌ Firebase permission denied
# ✅ Tabbatar security rules sun correct
#    Firestore → Rules → publish

echo "✅ Setup complete! ShareHub yana shirye."
