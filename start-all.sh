#!/usr/bin/env bash
# HARNESS: starts every Agent Spec React Native server on its harness port (never 3000/8000).
#   8330 Metro bundler            8331 Copilot Runtime (doc's server.ts, PORT=8331)
#   8332 per-page Copilot Runtimes (MyCopilotApp/runtime/pages-server.ts, /api/<page-id>/copilotkit)
#   8333 Agent Spec agents (backend/main.py: the LangGraph / WayFlow pages' backend/app.py and the
#        page agents, one path per page)
#   8339 emulator screen mirror (started by the recorder itself)
# Emulator: AVD qa_pixel, headless. The app reaches the host at 10.0.2.2 (doc's own rule).
# Usage: bash start-all.sh            start servers + emulator + install/launch the app
#        NO_EMU=1 bash start-all.sh   servers only
cd "$(dirname "$0")"
mkdir -p logs
# Every server runs in a real terminal (.qa/tools/ptyrun.cjs): logs/<name>.log plus logs/<name>.log.pty,
# the raw terminal the recorder shows on a failed take.
PTYRUN="node $(pwd)/.qa/tools/ptyrun.cjs"
SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
ADB="$SDK/platform-tools/adb"

if [ -z "$NO_EMU" ] && ! "$ADB" devices | grep -q "emulator-"; then
  "$SDK/emulator/emulator" -avd qa_pixel -no-window -no-audio -no-boot-anim -memory 3072 -cores 2 \
    -gpu host > logs/emulator.log 2>&1 &  # HARNESS: swiftshader froze System UI (ANR) on this laptop
fi

# ADDED: the pages read agent.json but never give one (backend/make_agent_json.py writes it).
(cd backend && uv run python make_agent_json.py > ../logs/make-agent-json.log 2>&1)
# CHANGED: the doc's `uvicorn backend.app:app --reload --port 8000`; every page agent in one process on :8333.
(cd backend && $PTYRUN ../logs/backend-8333.log --name "uv run uvicorn main:app --port 8333" -- uv run --env-file .env uvicorn main:app --port 8333) &
# Doc: `export OPENAI_API_KEY=sk-...` then `npx tsx server.ts`; the key comes from runtime.env (gitignored).
(cd MyCopilotApp && set -a && . ../runtime.env && set +a && $PTYRUN ../logs/runtime-8331.log --name "npx tsx server.ts" -- PORT=8331 npx tsx server.ts) &
# HARNESS: per-page runtimes on :8332, at /api/<page-id>/copilotkit
(cd MyCopilotApp && set -a && . ../runtime.env && set +a && $PTYRUN ../logs/runtimes-8332.log --name "npx tsx runtime/pages-server.ts" -- PORT=8332 npx tsx runtime/pages-server.ts) &
(cd MyCopilotApp && $PTYRUN ../logs/metro-8330.log --name "npx react-native start --port 8330" -- npx react-native start --port 8330) &

if [ -z "$NO_EMU" ]; then
  "$ADB" wait-for-device
  until [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]; do sleep 3; done
  # HARNESS: the APK is built from a short-path copy (C:\rnb, see tools/build-apk.sh): the repo path is
  # past Windows' 260-char limit for the worklets CMake build. JS still comes from this repo via Metro.
  for s in window_animation_scale transition_animation_scale animator_duration_scale; do "$ADB" shell settings put global $s 0; done
  until "$ADB" install -r /c/rnb/android/app/build/outputs/apk/debug/app-debug.apk 2>&1 | grep -q Success; do sleep 10; done
  # HARNESS: the APK was built with the default Metro port; point its dev server at 10.0.2.2:8330
  "$ADB" shell "run-as com.mycopilotapp sh -c 'mkdir -p shared_prefs && echo \"<?xml version=\\\"1.0\\\" encoding=\\\"utf-8\\\" standalone=\\\"yes\\\" ?><map><string name=\\\"debug_http_host\\\">10.0.2.2:8330</string></map>\" > shared_prefs/com.mycopilotapp_preferences.xml'"
  echo "app installed; open a page: adb shell am start -a android.intent.action.VIEW -d copilotqa://page/<id> com.mycopilotapp"
fi
wait
