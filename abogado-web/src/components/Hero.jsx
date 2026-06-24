import "../App.css";
import abogado from "../assets/abogado.jpg";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="heroText">
        <h1>
          Asesoría Legal Experta,
          <br />
          En Cada Paso del Camino
        </h1>

        <p>
          Nuestro equipo de abogados especializados está listo para brindarte
          orientación profesional, protegiendo tus derechos y garantizando la
          mejor defensa para tus intereses.
        </p>

        <button className="primaryBtn">
          Consulta con el Abogado
          <span> ↗</span>
        </button>
      </div>

      <div className="heroImage">
        <img src={abogado} alt="Abogado profesional" />
      </div>
    </section>
  );
}