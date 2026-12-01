import Header from "./components/Header.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <main>
        <section id="intro" className="mx-auto max-w6xl px-6 pb-24 pt-40">
          <h1 className="text-4xl font-black">Build smarter workflows</h1>
          <h1 className="text-4xl font-black">with Agentic AI</h1>
        </section>
      </main>
    </div>
  );
}

export default App;
