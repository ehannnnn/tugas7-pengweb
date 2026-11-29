function Footer({ nama, nim }) {
  return (
    <footer id="tentang" className="footer">
      <p>
        {nama} (NIM {nim}) - Tugas 7 Pengembangan Aplikasi Web.
      </p>
    </footer>
  );
}

export default Footer;