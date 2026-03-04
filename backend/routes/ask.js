const express = require("express");
const router = express.Router();
const products = require("../products.json");

router.post("/", async (req, res) => {
  const { query } = req.body;

  if (!query || query.trim() === "") {
    return res.status(400).json({ error: "Query is required" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI service not configured. Please set ANTHROPIC_API_KEY in .env" });
  }

  const productList = products
    .map((p) => `ID:${p.id} | ${p.name} | $${p.price} | tags: ${p.tags.join(", ")}`)
    .join("\n");

  const prompt = `You are a product recommendation assistant. Given a user query, return the most relevant product IDs from the catalog below.

Product Catalog:
${productList}

User Query: "${query}"

Instructions:
- Analyze the query and find the best matching products
- Return ONLY a valid JSON object with no extra text, no markdown, no backticks
- Format: {"productIds": [array of matching IDs], "summary": "brief explanation of why these products match"}
- If no products match, return {"productIds": [], "summary": "No matching products found"}
- Maximum 4 product recommendations`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("Anthropic API error:", err);
      return res.status(503).json({ error: "AI service temporarily unavailable" });
    }

    const data = await response.json();
    const text = data.content[0]?.text || "";

    let parsed;
    try {
      const clean = text.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(clean);
    } catch (e) {
      console.error("Failed to parse AI response:", text);
      return res.status(500).json({ error: "Failed to parse AI response" });
    }

    const matchedProducts = products.filter((p) =>
      parsed.productIds?.includes(p.id)
    );

    return res.json({
      products: matchedProducts,
      summary: parsed.summary || "",
    });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(503).json({ error: "AI service temporarily unavailable" });
  }
});

module.exports = router;
