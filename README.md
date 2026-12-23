# Jhoomzy — Production Live Ride App (Firebase + Capacitor)

No fake demo OTP, no fake driver simulation — yeh real **Firebase Auth + Firestore Realtime Sync + Live GPS + Esri Street Map + OSRM Road Routing** app hai.

## Step 1: Apna Free Firebase Project Setup Karein (5 min)
1. [console.firebase.google.com](https://console.firebase.google.com) par jaakar naya project banayein (`Jhoomzy`).
2. **Authentication → Sign-in method** mein **Email/Password** enable karein.
3. **Firestore Database → Create database** (Production mode) banayein aur `firestore.rules` file ke rules paste karke publish karein.
4. **Project Settings → Your apps → Web (`</>`)** se apne Firebase config keys copy karein aur `www/firebase-config.js` mein paste karein.

## Step 2: APK Build Karein (GitHub Actions)
1. Is ZIP ko extract karke saari files apne GitHub repo (`jhoomzy-apk`) ke root mein upload karein.
2. **Actions** tab → **Build Jhoomzy Production APK** run karein.
3. **Artifacts → `jhoomzy-production-apk`** download karein — uske andar `app-debug.apk` milega.

## Do Phones Par Live Test
- **Phone 1 (Rider):** Account banakar ride book karein (Firestore `rides` collection mein live entry banegi).
- **Phone 2 (Captain):** Account banakar **Captain Mode → Go Online** karein — aapko Phone 1 ki live request dikhegi, accept karein, OTP daalein aur trip live complete karein.
