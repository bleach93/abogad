import "../App.css";
import workwithus from "../assets/workwius.png";

export default function Contact() {
  return (
    <section className="contactSection" id="contacto">
      <div className="contactImage">
        <img src={workwithus} alt="Trabaja con nosotros" />
      </div>

      <div className="contactFormBox">
        <span className="sectionTag">Trabaja con nosotros</span>

        <h2>Contáctanos</h2>

        <p>
          Agenda una consulta y recibe orientación legal personalizada.
        </p>

        <form className="contactForm">
          <input type="text" placeholder="Nombre completo" />
          <input type="email" placeholder="Correo electrónico" />
          <input type="tel" placeholder="Teléfono" />
          <textarea placeholder="Describe tu caso"></textarea>

          <button type="submit">
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
}