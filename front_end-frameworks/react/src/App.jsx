import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Features from "./components/Features.jsx";
import Insights from "./components/Insights.jsx"

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <main>
        <Hero />
        <About />
        <Features/>
        <Insights/>
      </main>
    </div>
  );
}

export default App;
