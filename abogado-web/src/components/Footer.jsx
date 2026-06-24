import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerBrand">
          <h2>Abogado Fernando Tirado Adrián</h2>

          <p>
            Asesoría jurídica profesional, atención personalizada y defensa de
            tus derechos.
          </p>

          <div className="socialLinks">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a
              href="https://wa.me/526691234567"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="footerColumn">
          <h3>Navegación</h3>

          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footerColumn">
          <h3>Servicios</h3>

          <a href="#servicios">Derecho Civil</a>
          <a href="#servicios">Derecho Familiar</a>
          <a href="#servicios">Derecho Laboral</a>
          <a href="#servicios">Derecho Mercantil</a>
        </div>
      </div>

      <div className="footerBottom">
        <p style={{ textAlign: "center", fontSize: "14px", color: "#888", marginTop: "10px" }}>
          © 2026 Abogado Fernando Tirado Adrián. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}