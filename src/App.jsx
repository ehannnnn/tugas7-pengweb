import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatCard from "./components/StatCard";
import SearchFilter from "./components/SearchFilter";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { initialProducts, categories } from "./data/products";

const NAMA = "Raihan Dwiyuga Fadilah";
const NIM = "1247050075";

const STORAGE_KEY = "tugas7-products";

function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });
  const [keyword, setKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [showForm, setShowForm] = useState(false); 

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => {
    setProducts([newProduct, ...products]); 
    setShowForm(false);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id)); 
  };

  const toggleFavorite = (id) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)) 
    );
  };

  const filteredProducts = products.filter((p) => {
    const matchKeyword = p.name.toLowerCase().includes(keyword.toLowerCase());
    const matchCategory = activeCategory === "Semua" || p.category === activeCategory;
    return matchKeyword && matchCategory;
  });

  const totalProducts = products.length;
  const favoriteCount = products.filter((p) => p.favorite).length;
  const averagePrice =
    totalProducts === 0
      ? 0
      : Math.round(products.reduce((sum, p) => sum + p.price, 0) / totalProducts);

  return (
    <>
      <Navbar brand="TokoKu" />

      <main className="page">
        <Hero
          greeting="Selamat datang di TokoKu"
          title="Kelola produkmu, tampilkan yang terbaik."
          subtitle="Catat, cari, dan tandai produk favorit dalam satu katalog."
          nama={NAMA}
          nim={NIM}
        />

        <section className="summary">
          <h2>Ringkasan Produk</h2>
          <div className="stats">
            <StatCard label="Total produk" value={totalProducts} note="Semua produk di katalog" />
            <StatCard label="Favorit" value={favoriteCount} note="Produk yang ditandai favorit" />
            <StatCard
              label="Harga rata-rata"
              value={`Rp ${averagePrice.toLocaleString("id-ID")}`}
              note="Dari seluruh produk"
            />
          </div>
        </section>

        <section id="katalog" className="catalog">
          <div className="catalog-head">
            <div>
              <h2>Katalog Produk</h2>
              <p>{filteredProducts.length} produk ditampilkan</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? "Tutup form" : "+ Tambah produk"}
            </button>
          </div>

          {showForm && <ProductForm onAdd={addProduct} onCancel={() => setShowForm(false)} />}

          <SearchFilter
            keyword={keyword}
            onKeywordChange={setKeyword}
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <ProductList
            products={filteredProducts}
            onDelete={deleteProduct}
            onToggleFavorite={toggleFavorite}
          />
        </section>
      </main>

      <Footer nama={NAMA} nim={NIM} />
    </>
  );
}

export default App;