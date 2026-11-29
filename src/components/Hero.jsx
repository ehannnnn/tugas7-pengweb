function Hero({ greeting, title, subtitle, nama, nim }) {
  return (
    <section id="beranda" className="hero">
      <p className="hero-greeting">{greeting}</p>
      <h1>{title}</h1>
      <p className="hero-sub">{subtitle}</p>
      <p className="hero-identity">
        Dibuat oleh <strong>{nama}</strong>, NIM {nim}
      </p>
    </section>
  );
}

export default Hero;