function SearchFilter({ keyword, onKeywordChange, categories, activeCategory, onCategoryChange }) {
  return (
    <div className="search-filter">
      <input
        type="search"
        aria-label="Cari produk"
        placeholder="Cari nama produk"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <div className="chips">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cat === activeCategory ? "chip active" : "chip"}
            aria-pressed={cat === activeCategory}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilter;