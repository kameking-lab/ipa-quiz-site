#!/usr/bin/env bash
set -euo pipefail
mkdir -p "$SHOTS_OUT"
ditto -x -k unsigned/store-simulator.zip "$RUNNER_TEMP/simulator-app"
udid=$(xcrun simctl create "Store $MODEL" "com.apple.CoreSimulator.SimDeviceType.$MODEL" com.apple.CoreSimulator.SimRuntime.iOS-26-2)
server_pid='' driver_pid=''
cleanup() {
  if [[ -n "$driver_pid" ]]; then kill "$driver_pid" 2>/dev/null || true; fi
  if [[ -n "$server_pid" ]]; then kill "$server_pid" 2>/dev/null || true; fi
  xcrun simctl shutdown "$udid" || true
  xcrun simctl delete "$udid" || true
}
trap cleanup EXIT
xcrun simctl boot "$udid"
xcrun simctl bootstatus "$udid" -b
if [[ "$LOCAL_SITE" == yes ]]; then
  # Disposable runner: the ordinary app and its native plugins keep their
  # registered origin. Only the unpacked site handles requests for that name.
  tls="$RUNNER_TEMP/store-local-tls"
  mkdir -m 700 "$tls"
  openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj '/CN=Store job CA' \
    -addext 'basicConstraints=critical,CA:TRUE' -keyout "$tls/ca.key" -out "$tls/ca.crt" 2>/dev/null
  openssl req -new -newkey rsa:2048 -nodes -subj '/CN=www.kakomon-ai.jp' -keyout "$tls/site.key" -out "$tls/site.csr" 2>/dev/null
  printf '%s\n' 'subjectAltName=DNS:www.kakomon-ai.jp' 'extendedKeyUsage=serverAuth' 'basicConstraints=CA:FALSE' > "$tls/site.ext"
  openssl x509 -req -in "$tls/site.csr" -CA "$tls/ca.crt" -CAkey "$tls/ca.key" -CAcreateserial -days 1 -extfile "$tls/site.ext" -out "$tls/site.crt" 2>/dev/null
  xcrun simctl keychain "$udid" add-root-cert "$tls/ca.crt"
  echo '127.0.0.1 www.kakomon-ai.jp' | sudo tee -a /etc/hosts >/dev/null
  export STORE_TLS_DIR="$tls" NODE_ENV=production
  cp mobile/tests/store-shots/local-site.cjs site/store-local.cjs
  # Only the loopback listener needs the privileged port. Drop the elevated
  # identity before loading Next. Sales and payment credentials stay disabled.
  (cd site && exec sudo -n env STORE_TLS_DIR="$tls" NODE_ENV=production \
    BILLING_PRODUCT=subscription BILLING_WEBHOOK_MODE=stripe-live BILLING_SOURCE_INSTANCE=store-local \
    BILLING_ORIGIN=https://www.kakomon-ai.jp AUTH_URL=https://www.kakomon-ai.jp \
    "$(command -v node)" store-local.cjs) > "$RUNNER_TEMP/site.log" 2>&1 &
  server_pid=$!
  for i in {1..60}; do
    if curl -fsS --cacert "$tls/ca.crt" https://www.kakomon-ai.jp/api/mobile/listening?exam=fp2 -o "$RUNNER_TEMP/episodes.json" 2>/dev/null; then break; fi
    if ! kill -0 "$server_pid" 2>/dev/null; then tail -30 "$RUNNER_TEMP/site.log"; exit 1; fi
    sleep 2
  done
  test -s "$RUNNER_TEMP/episodes.json"
  if [[ "$CAPTURE_AUDIO" == yes ]]; then
    python3 -c 'import json,sys; assert json.load(open(sys.argv[1]))["episodes"], "Published audio missing from the local site"' "$RUNNER_TEMP/episodes.json"
  fi
fi
printf 'app=%s\nsite=%s\nloopback=%s\naudio=%s\ndevice=%s\n' "$GITHUB_SHA" "$SITE_SHA" "$LOCAL_SITE" "$CAPTURE_AUDIO" "$MODEL" > "$SHOTS_OUT/source.txt"
xcrun simctl ui "$udid" appearance light
xcrun simctl ui "$udid" content_size large
xcrun simctl spawn "$udid" defaults write NSGlobalDomain AppleLanguages -array ja
xcrun simctl spawn "$udid" defaults write NSGlobalDomain AppleLocale ja_JP
xcrun simctl status_bar "$udid" override --time '9:41' --dataNetwork wifi --wifiMode active --wifiBars 3 --cellularMode active --cellularBars 4 --batteryState charged --batteryLevel 100
xcrun simctl install "$udid" "$RUNNER_TEMP/simulator-app/App.app"
appium --address 127.0.0.1 --port 4723 > "$RUNNER_TEMP/store-driver.log" 2>&1 &
driver_pid=$!
for i in {1..45}; do
  if curl -fsS http://127.0.0.1:4723/status >/dev/null 2>&1; then break; fi
  sleep 1
done
python3 -u mobile/tests/store-shots/capture.py "$udid" "$SLUG"
