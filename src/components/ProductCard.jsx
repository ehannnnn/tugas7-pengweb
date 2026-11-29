import { useState } from "react";

function ProductCard({ product, onDelete, onToggleFavorite }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <article className="card">
      <div className="card-head">
        <span className="badge">{product.category}</span>
        <button
          className={product.favorite ? "fav-btn is-active" : "fav-btn"}
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={product.favorite}
        >
          {product.favorite ? "Favorit" : "Tandai favorit"}
        </button>
      </div>

      <h3>{product.name}</h3>
      <p className="price">Rp {product.price.toLocaleString("id-ID")}</p>

      {showDetail && <p className="desc">{product.description}</p>}

      <div className="card-actions">
        <button className="btn" onClick={() => setShowDetail(!showDetail)}>
          {showDetail ? "Sembunyikan detail" : "Lihat detail"}
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(product.id)}>
          Hapus
        </button>
      </div>
    </article>
  );
}

export default ProductCard;