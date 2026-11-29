function Footer({ nama, nim }) {
  return (
    <footer id="tentang" className="footer">
      <p>
        Aplikasi katalog produk dibuat dengan React dan Vite oleh {nama} (NIM {nim})
        untuk Tugas 7 Pengembangan Aplikasi Web.
      </p>
    </footer>
  );
}

export default Footer;