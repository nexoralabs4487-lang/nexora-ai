const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "NEXORA AI",
    company: "NEXORA LABS",
    status: "online",
    message: "Intelligence Beyond Limits"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "NEXORA AI Backend",
    status: "healthy"
  });
});

app.listen(PORT, () => {
  console.log(`NEXORA AI running on port ${PORT}`);
});
