function Navbar({ brand }) {
  return (
    <nav className="navbar" aria-label="Navigasi utama">
      <a href="#beranda" className="navbar-brand">{brand}</a>
      <ul className="navbar-links">
        <li><a href="#beranda">Beranda</a></li>
        <li><a href="#katalog">Katalog</a></li>
        <li><a href="#tentang">Tentang</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;