import { useEffect, useState } from "react";
import "../App.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbarScrolled" : ""}`}>
        <div className="logo">Abogado Fernando Tirado Adrián</div>

        <nav className={`navMenu ${menuOpen ? "active" : ""}`}>
          <a href="#inicio" onClick={closeMenu}>Inicio</a>
          <a href="#nosotros" onClick={closeMenu}>Nosotros</a>
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
        </nav>

        <button className="outlineBtn" onClick={() => setModalOpen(true)}>
          <span>Contáctanos</span>
        </button>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {menuOpen && <div className="overlay" onClick={closeMenu} />}

      {modalOpen && (
        <div className="modalOverlay" onClick={() => setModalOpen(false)}>
          <div className="contactModal" onClick={(e) => e.stopPropagation()}>
            <button className="modalClose" onClick={() => setModalOpen(false)}>
              ×
            </button>

            <h2>Contáctanos</h2>
            <p>Agenda una consulta con el abogado Fernando Tirado Adrián.</p>

            <form className="modalForm">
              <input type="text" placeholder="Nombre completo" />
              <input type="email" placeholder="Correo electrónico" />
              <input type="tel" placeholder="Teléfono" />
              <textarea placeholder="Cuéntanos tu caso"></textarea>

              <button type="submit">Enviar mensaje</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}