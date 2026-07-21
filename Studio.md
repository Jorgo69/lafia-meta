Étape 1 — Installer Android Studio

`sudo snap install android-studio --classic`
Étape 2 — Lancer Android Studio et finir le setup

`android-studio`
Au premier lancement il va te demander de télécharger le SDK Android. Accepte tout par défaut. Ça prend du temps (~2-4 Go).

Étape 3 — Configurer les variables d'environnement
Ajouter dans ton ~/.bashrc :


export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/tools"
Étape 4 — Reviens me voir
Une fois Android Studio installé et le SDK téléchargé, dis-moi. Je m'occupe de :

Installer nativephp/mobile
Configurer le build Android
Lancer le premier build
Tu veux un téléphone physique ou un émulateur pour tester ?

`sudo usermod -aG kvm jorgo-root`


--------------------------------
Voici le guide complet et corrigé :

Build Android — Guide complet
Étape 1 — Copier les sources

cd /home/jorgo-root/Bureau/Bureau/Perso/Lafia/lafia-app
rsync -a --delete \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='vendor' \
  --exclude='nativephp' \
  --exclude='storage/logs' \
  --exclude='storage/framework/cache' \
  --exclude='storage/framework/sessions' \
  --exclude='storage/framework/views' \
  . /tmp/lafia-build/
Étape 2 — Installer les dépendances PHP

cd /tmp/lafia-build
composer install --no-dev --optimize-autoloader --quiet
Étape 3 — Vider les caches Laravel ⚠️ (obligatoire)

mkdir -p storage/framework/{cache,sessions,views,testing} storage/logs
`php artisan view:clear`
`php artisan config:clear`
`php artisan cache:clear`
`php artisan route:clear`

Pour repartir de zero: `adb shell pm clear com.lafia.app`
Étape 4 — Créer le bundle

rm -f /home/jorgo-root/Bureau/Bureau/Perso/Lafia/lafia-app/nativephp/android/app/src/main/assets/laravel_bundle.zip

zip -rq \
  /home/jorgo-root/Bureau/Bureau/Perso/Lafia/lafia-app/nativephp/android/app/src/main/assets/laravel_bundle.zip \
  . \
  --exclude="*.git*"
Étape 5 — Compiler l'APK

cd /home/jorgo-root/Bureau/Bureau/Perso/Lafia/lafia-app/nativephp/android
./gradlew clean assembleDebug
Étape 6 — Vérifier que le téléphone est connecté

adb devices
Tu dois voir ton téléphone listé. Si rien → débrancher/rebrancher + accepter le popup sur le téléphone.

Étape 7 — Installer l'APK

adb install -r app/build/outputs/apk/debug/app-debug.apk
Tu dois voir Success à la fin.

Étape 8 — Lancer l'app et capturer les erreurs PHP

adb shell "run-as com.lafia.app cat /data/user/0/com.lafia.app/app_storage/persisted_data/storage/logs/laravel.log" | tail -50
Étape 9 — Si crash natif (app qui se ferme brutalement)

adb logcat -d | grep -E "FATAL|AndroidRuntime|crash" | tail -20
Rappel : ce guide est uniquement pour les changements qui touchent Android (.kt, AndroidManifest.xml, permissions). Pour tout le reste → ouvre juste http://127.0.0.1:8000 dans le navigateur.