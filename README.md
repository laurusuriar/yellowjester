# Yellow Jester signaling server

A tiny WebRTC signaling server (PeerJS). It only relays the connection
handshake so two browsers can find each other — **video and audio never pass
through it** (that stays peer-to-peer). Running your own replaces the free
PeerJS public broker, which is unreliable.

It needs an **always-on Node host** — Hostinger shared hosting can't run this.
Good free/cheap options: Render, Railway, Fly.io, or any small VPS.

## Deploy on Render (free tier, easiest)

1. Put this `signaling/` folder in a Git repo (GitHub/GitLab) — push the whole
   `ispy` repo, or just this folder.
2. On [render.com](https://render.com): **New → Web Service**, connect the repo.
3. Settings:
   - **Root Directory**: `signaling` (if you pushed the whole repo)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Create the service. When it's live you'll get a URL like
   `https://yellowjester-signal.onrender.com`.
5. Verify: open that URL — you should see "Yellow Jester signaling server is
   running."

> Note: Render's free tier sleeps after ~15 min idle and takes ~30s to wake on
> the next request. For an always-on camera, use a paid instance ($7/mo) or
> Railway/Fly. Functionally it still works on free — just a cold-start delay.

## Point the app at it

Edit `config.js` at your site root (no rebuild needed) and fill the `peer`
block with your server's domain:

```js
window.ISPY_CONFIG = {
  apiBase: "https://www.yellowjester.com/api",
  googleClientId: "…",
  peer: {
    host: "yellowjester-signal.onrender.com", // your server, no https://, no path
    port: 443,
    path: "/peerjs",
    secure: true,
  },
};
```

Reload the site (hard refresh). Cameras and viewers now use your server instead
of the public broker. Leaving `host` empty falls back to the public broker.

## Run locally (optional)

```bash
cd signaling
npm install
npm start          # listens on http://localhost:9000
```

Then in `config.js`: `peer: { host: "localhost", port: 9000, path: "/peerjs", secure: false }`.

## Custom subdomain (optional, nicer)

Point a subdomain like `signal.yellowjester.com` at your host (Render → Settings
→ Custom Domain), then set `host: "signal.yellowjester.com"` in `config.js`.
