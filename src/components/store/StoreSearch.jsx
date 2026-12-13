import "../../styles/store/StoreSearch.css";

function StoreSearch({ input, setInput }) {
  return (
    <div className="store-search">
      <span className="store-search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search products..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Search products"
      />

      {input && (
        <button
          type="button"
          className="store-search-clear"
          onClick={() => setInput("")}
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default StoreSearch;