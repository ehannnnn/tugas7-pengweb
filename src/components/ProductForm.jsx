import { useState } from "react";

function ProductForm({ onAdd, onCancel }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Makanan");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (name.trim() === "" || price === "") {
      setError("Isi nama produk dan harganya dulu, ya.");
      return;
    }

    onAdd({
      id: Date.now(),
      name: name.trim(),
      category,
      price: Number(price),
      description: description.trim() || "Belum ada deskripsi.",
      favorite: false,
    });

    setName("");
    setPrice("");
    setDescription("");
    setCategory("Makanan");
    setError("");
  };

  return (
    <form id="tambah" className="product-form" onSubmit={handleSubmit}>
      <h2>Tambah produk</h2>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="field">
        <label htmlFor="p-name">Nama produk</label>
        <input
          id="p-name"
          type="text"
          placeholder="Contoh: Teh Melati"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="p-category">Kategori</label>
        <select
          id="p-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Makanan</option>
          <option>Minuman</option>
          <option>Aksesoris</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="p-price">Harga (Rp)</label>
        <input
          id="p-price"
          type="number"
          min="0"
          placeholder="25000"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="p-desc">Deskripsi (opsional)</label>
        <textarea
          id="p-desc"
          placeholder="Ceritakan singkat tentang produknya"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Simpan produk
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Batal
        </button>
      </div>
    </form>
  );
}

export default ProductForm;