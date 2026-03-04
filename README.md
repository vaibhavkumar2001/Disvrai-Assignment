# ✦ Discvrai — AI-Powered Product Discovery

A full-stack mini product discovery app that uses an LLM to understand natural language queries and return relevant products.

---

## 🚀 Features

- Browse a full product catalog
- Ask questions in plain English (e.g., "Show me budget laptops")
- AI (Claude) interprets your query and returns relevant products with a summary
- Clean, dark editorial UI with skeleton loading states and error handling

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js + Express |
| AI | Anthropic Claude API |
| Frontend | React + Vite |
| Styling | Custom CSS (no framework) |

---

## 📁 Project Structure

```
ai-product-discovery/
├── backend/
│   ├── server.js          # Express server
│   ├── products.json      # Mock product catalog
│   ├── routes/
│   │   └── ask.js         # POST /api/ask — AI endpoint
│   ├── .env               # Your API key (create this)
│   └── .env.example       # Template
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── Header.jsx
│   │       ├── SearchBar.jsx
│   │       └── ProductCard.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- npm v9+
- Anthropic API key (get one at https://console.anthropic.com)

---

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd ai-product-discovery
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-...
PORT=5000
```

Start the backend:
```bash
npm run dev    # with nodemon (auto-reload)
# or
npm start      # production
```

Backend runs on: `http://localhost:5000`

---

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:3000`

---

## 🔌 API Endpoints

### `GET /api/products`
Returns all products.

**Response:**
```json
[
  { "id": 1, "name": "Apex Gaming Laptop", "price": 1499, ... }
]
```

---

### `POST /api/ask`
Sends a natural language query to the AI.

**Request:**
```json
{ "query": "budget laptop for students" }
```

**Response:**
```json
{
  "products": [...],
  "summary": "These affordable laptops are perfect for students on a budget."
}
```

---

## 🧪 Test Queries

Try these in the search bar:
- `"best gaming laptop"`
- `"I need something affordable"`
- `"wireless audio gear"`
- `"monitor for design work"`
- `"mechanical keyboard"`

---

## 🔐 Security Notes

- Never commit `.env` to GitHub — it's in `.gitignore`
- API key is used only server-side; the frontend never sees it

---

## 🌐 Deployment

**Frontend → Vercel / Netlify**
- Build command: `npm run build`
- Output directory: `dist`

**Backend → Render / Railway**
- Start command: `npm start`
- Add `ANTHROPIC_API_KEY` as an environment variable in the dashboard
- Update the API URL in `frontend/src/App.jsx` from `localhost:5000` to your deployed URL

---

## 📄 License

MIT
