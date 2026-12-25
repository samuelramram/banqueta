set -e
unset JAVA_TOOL_OPTIONS; cd /home/claude/apk; T=sdk/android-15; J=sdk/android-35/android.jar; rm -rf out && mkdir -p out/cls
$T/aapt2 compile --dir app/res -o out/res.zip
$T/aapt2 link -o out/u.apk -I $J --manifest app/AndroidManifest.xml -A app/assets --java out/gen out/res.zip --auto-add-overlay
javac -source 11 -target 11 -Xlint:-options -cp $J -d out/cls app/src/mx/banqueta/*.java 2>&1 | grep -v "^Note" || true
$T/d8 --min-api 26 --lib $J --output out $(find out/cls -name '*.class')
(cd out && zip -q u.apk classes.dex); $T/zipalign -f 4 out/u.apk out/a.apk
[ -f llave.jks ] || keytool -genkeypair -keystore llave.jks -storepass $CLAVE -keypass $CLAVE -alias b -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Banqueta" 2>/dev/null
$T/apksigner sign --ks llave.jks --ks-pass pass:$CLAVE --out Banqueta.apk out/a.apk
$T/apksigner verify -v Banqueta.apk | head -5; $T/aapt2 dump badging Banqueta.apk | grep -E "package|launchable|targetSdk|application-label:|uses-perm"; ls -la Banqueta.apk
