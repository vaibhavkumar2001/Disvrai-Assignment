import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import Header from "./components/Header";

const API_BASE = "https://disvrai-assignment.vercel.app/";

export default function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [isFiltered, setIsFiltered] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(data);
        setDisplayedProducts(data);
        setInitialLoading(false);
      })
      .catch(() => {
        setError("Could not connect to the backend. Make sure it's running on port 5000.");
        setInitialLoading(false);
      });
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setSummary("");

    try {
      const res = await fetch(`${API_BASE}/api/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setDisplayedProducts(data.products);
      setSummary(data.summary);
      setIsFiltered(true);
    } catch (err) {
      setError(err.message || "Failed to get AI recommendations");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setDisplayedProducts(allProducts);
    setQuery("");
    setSummary("");
    setError("");
    setIsFiltered(false);
  };

  return (
    <div className="app">
      <Header />
      <main className="main">
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          onReset={handleReset}
          loading={loading}
          isFiltered={isFiltered}
        />

        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {summary && (
          <div className="summary-banner">
            <span className="summary-icon">🤖</span>
            <span>{summary}</span>
          </div>
        )}

        {isFiltered && (
          <p className="results-label">
            {displayedProducts.length} result{displayedProducts.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
        )}

        {initialLoading ? (
          <div className="loading-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : (
          <div className="product-grid">
            {displayedProducts.length === 0 ? (
              <div className="empty-state">
                <p className="empty-icon">🔍</p>
                <p>No products found. Try a different query.</p>
              </div>
            ) : (
              displayedProducts.map((p) => <ProductCard key={p.id} product={p} />)
            )}
          </div>
        )}
      </main>
    </div>
  );
}
