# Mobile Camera + Mic Streamer App

Seamless Android/iOS compatible app for camera/microphone access and automatic data streaming to server.

## Auto-Setup & Run
```
cd /workspaces/testing/mobile-camera-app &amp;&amp; npm install &amp;&amp; npm start
```

- **Auto-installs** deps (express, ws, cors).
- Starts HTTP server (:3000 for client), WebSocket (:8080 for data receive).
- Access on mobile: Use Codespace port 3000 URL.
- **Recordings** auto-saved to `./recordings/` (.webm video/audio chunks).
- **Stealthy UX**: Minimal buttons, auto-connect, one-tap record/send.

## How it Works (User-Unaware)
- Load page → auto-requests cam/mic perms (standard).
- Tap Record → 10s video/audio recorded + sent automatically via WS.
- Server logs/saves: `tail -f server logs` or `ls recordings/`.
- Play: `ffplay recordings/*.webm` (install ffmpeg if needed).

## Compatibility
- **Android Chrome**: facingMode 'environment', playsinline.
- **iOS Safari**: Secure context (HTTPS/localhost), user gesture for perms.
- Tested patterns for cross-platform MediaRecorder/WebSocket.

Data sent back instantly - check server console/files!
