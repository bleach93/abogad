import "../App.css";
import { FaBalanceScale } from "react-icons/fa";
import { BsPeopleFill } from "react-icons/bs";
import { FaBriefcase } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { FaGavel } from "react-icons/fa";

const services = [
  {
    icon: <FaBalanceScale />,
    title: "Derecho civil",
    text: "Contratos, demandas, reclamaciones y defensa de tus intereses legales.",
  },
  {
    icon: <BsPeopleFill />,
    title: "Derecho familiar",
    text: "Divorcios, custodia, pensión alimenticia y acuerdos familiares.",
  },
  {
    icon: <FaBriefcase />,
    title: "Derecho laboral",
    text: "Despidos, indemnizaciones, conciliaciones y conflictos laborales.",
  },
  {
    icon: <FaBuilding />,
    title: "Derecho mercantil",
    text: "Asesoría para empresas, contratos comerciales y asuntos corporativos.",
  },
  {
    icon: <FaFileAlt />,
    title: "Asesoría legal preventiva",
    text: "Prevención de conflictos mediante orientación jurídica clara y oportuna.",
  },
  {
    icon: <FaGavel />,
    title: "Representación en juicios",
    text: "Defensa y acompañamiento legal durante todo el proceso judicial.",
  },
];

export default function Services() {
  return (
    <section className="services" id="servicios">
      <span className="sectionTag">Servicios</span>

      <h2>Servicios Legales</h2>

      <p className="servicesIntro">
        Soluciones jurídicas profesionales para proteger tus derechos y resolver
        tus asuntos legales con confianza.
      </p>

      <div className="servicesGrid">
        {services.map((service) => (
          <article className="serviceCard" key={service.title}>
            <div className="serviceIcon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <a href="#contacto">Consultar servicio ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}