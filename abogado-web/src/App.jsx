import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Results from "./components/Results";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="page">
      <Navbar />
      <Hero />
      <Results />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;