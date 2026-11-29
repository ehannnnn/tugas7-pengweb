import ProductCard from "./ProductCard";

function ProductList({ products, onDelete, onToggleFavorite }) {
  if (products.length === 0) {
    return (
      <p className="empty">
        Belum ada produk yang cocok. Coba kata kunci lain, atau tambahkan produk baru di form.
      </p>
    );
  }

  return (
    <div className="grid">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default ProductList;