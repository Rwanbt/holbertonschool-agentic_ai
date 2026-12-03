import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Features from "./sections/Features.jsx";
import Insights from "./sections/Insights.jsx"
import Contact from "./sections/Contact.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <main>
        <Hero />
        <About />
        <Features/>
        <Insights/>
        <Contact/>
      </main>
    </div>
  );
}

export default App;
