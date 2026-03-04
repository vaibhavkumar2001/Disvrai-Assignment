export default function SearchBar({ query, setQuery, onSearch, onReset, loading, isFiltered }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") onSearch();
  };

  return (
    <div className="search-section">
      <h2 className="search-title">What are you looking for?</h2>
      <p className="search-subtitle">
        Ask in plain English — our AI understands what you need
      </p>
      <div className="search-examples">
        {["budget laptop for students", "best gaming gear", "wireless audio under $100"].map((ex) => (
          <button
            key={ex}
            className="example-chip"
            onClick={() => setQuery(ex)}
          >
            {ex}
          </button>
        ))}
      </div>
      <div className="search-row">
        <input
          className="search-input"
          type="text"
          placeholder='Try "gaming laptop" or "noise cancelling headphones"...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <button
          className="search-btn"
          onClick={onSearch}
          disabled={loading || !query.trim()}
        >
          {loading ? (
            <span className="spinner" />
          ) : (
            "Ask AI"
          )}
        </button>
        {isFiltered && (
          <button className="reset-btn" onClick={onReset}>
            Show All
          </button>
        )}
      </div>
    </div>
  );
}
