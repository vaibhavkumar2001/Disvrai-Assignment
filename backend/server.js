require("dotenv").config();
const express = require("express");
const cors = require("cors");
const products = require("./products.json");
const askRoute = require("./routes/ask");

const app = express();

app.use(cors());
app.use(express.json());

// Root
app.get("/", (req, res) => {
  res.json({ message: "AI Product Discovery API is running 🚀" });
});

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// AI ask endpoint
app.use("/api/ask", askRoute);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
