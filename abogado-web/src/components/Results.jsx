import "../App.css";
import { BsPeopleFill } from "react-icons/bs";
import { IoStarSharp } from "react-icons/io5";
import { FaBalanceScale } from "react-icons/fa";
import { FaBriefcase } from "react-icons/fa";


const results = [
  {
    icon: <FaBriefcase />,
    number: "15+",
    title: "Años de experiencia",
    text: "Brindando soluciones legales efectivas.",
  },
  {
    icon: <BsPeopleFill />,
    number: "500+",
    title: "Casos exitosos",
    text: "Resultados favorables para nuestros clientes.",
  },
  {
    icon: <IoStarSharp />,
    number: "98%",
    title: "Clientes satisfechos",
    text: "Tu confianza y tranquilidad son nuestra prioridad.",
  },
  {
    icon: <FaBalanceScale />,
    number: "24/7",
    title: "Atención personalizada",
    text: "Te acompañamos en cada paso de tu proceso.",
  },
];

export default function Results() {
  return (
    <section className="results" id="nosotros">
      <section className="statsIntro">
        <span>Resultados</span>
        <h2>La Confianza de Nuestros Clientes Habla por Nosotros</h2>
        <p>
            Hemos acompañado a cientos de personas y empresas en la resolución de sus asuntos legales, brindando asesoría clara, representación sólida y resultados que generan tranquilidad.
        </p>
    </section>
      <div className="resultsGrid">
        {results.map((item) => (
          <article className="resultCard" key={item.title}>
            <div className="resultIcon">{item.icon}</div>
            <h3>{item.number}</h3>
            <div className="resultLine"></div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}