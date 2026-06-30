// Yellow Jester signaling server.
//
// This only relays the tiny WebRTC handshake (SDP/ICE) so two browsers can
// find each other. Audio/video never flows through here — it goes directly
// device-to-device. Deploy this on any always-on Node host (Render, Railway,
// Fly.io, a VPS). See README.md.

const express = require("express");
const cors = require("cors");
const { ExpressPeerServer } = require("peer");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 9000;

// Health check / friendly root (also used by host platforms to verify the app).
app.get("/", (_req, res) => {
  res.send("Yellow Jester signaling server is running.");
});

const server = app.listen(PORT, () => {
  console.log(`Signaling server listening on :${PORT}`);
});

// The browser config uses path: "/peerjs". The PeerServer's `path` option must
// match that; the server itself is mounted at the app root.
const peerServer = ExpressPeerServer(server, {
  path: "/peerjs",
  allow_discovery: false,
});
app.use("/", peerServer);

peerServer.on("connection", (client) => {
  console.log("peer connected:", client.getId());
});
peerServer.on("disconnect", (client) => {
  console.log("peer disconnected:", client.getId());
});
