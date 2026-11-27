const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/", (_req, res) => {
  res.json({
    app: "TRADER AI",
    status: "ONLINE",
    mode: "DEMO",
    note: "Demo backend only. No live market feed or AI prediction is connected."
  });
});

app.get("/health", (_req, res) => res.json({ status: "OK" }));

app.get("/api/status", (_req, res) => {
  res.json({
    app: "TRADER AI",
    server: "ONLINE",
    mode: "DEMO",
    liveMarketData: false,
    aiAnalysis: false,
    autoTrading: false
  });
});

// Clearly simulated placeholder. Never use this as a real trading signal.
app.get("/api/demo-signal", (_req, res) => {
  res.json({
    mode: "DEMO_SIMULATED",
    signal: "NO TRADE",
    confidence: null,
    message: "No live market data or AI model is connected. This is not a trading recommendation."
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`TRADER AI backend listening on ${PORT}`));
