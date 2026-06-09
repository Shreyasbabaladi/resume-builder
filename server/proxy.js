/**
 * Minimal AI proxy — keeps the Anthropic API key on the server.
 * The browser calls /api/anthropic (same-origin); this forwards to Anthropic
 * with the key from the environment. Never ship the key to the client.
 *
 * Run:  ANTHROPIC_API_KEY=sk-ant-... npm run proxy
 * Deps: npm i express cors   (dev-only; not bundled into the app)
 */

import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const API_KEY = process.env.ANTHROPIC_API_KEY;
if (!API_KEY) {
  console.warn("[proxy] ANTHROPIC_API_KEY is not set — requests will fail until it is.");
}

app.post("/api/anthropic", async (req, res) => {
  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(req.body),
    });
    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(502).json({ error: "proxy_failed", message: String(err) });
  }
});

const PORT = process.env.PORT || 8787;
app.listen(PORT, () => console.log(`[proxy] listening on http://localhost:${PORT}`));
