import Brand from "../ui/Brand.jsx";
import SocialLink from "../ui/SocialLink.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black px-6">
      <div className="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 flex flex-col justify-start items-start gap-4">
          <Brand align="start" />
          <p className="text-xs text-slate-500">Explore the future of development with Agentic AI.</p>
          <div className="flex flex-row justify-start items-center gap-2">
            <SocialLink href="https://www.instagram.com/holbertonfrance/" label="Instagram" icon="instagram" />
            <SocialLink href="https://www.tiktok.com/@holbertonfrance" label="TikTok" icon="tiktok" />
            <SocialLink href="https://x.com/HolbertonFRA" label="X" icon="twitter-x" />
            <SocialLink href="https://www.youtube.com/@HolbertonFrance" label="YouTube" icon="youtube" />
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold">Navigation</h3>
          <ul className="text-xs text-slate-500 flex flex-col justify-start items-start gap-2">
            <li><a className="hover:text-slate-50" href="#hero-section">Hero section</a></li>
            <li><a className="hover:text-slate-50" href="#about-section">About</a></li>
            <li><a className="hover:text-slate-50" href="#features-section">Features</a></li>
            <li><a className="hover:text-slate-50" href="#insights-section">Insights</a></li>
            <li><a className="hover:text-slate-50" href="#contact-section">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold">Holberton School</h3>
          <ul className="text-xs text-slate-500 flex flex-col justify-start items-start gap-2">
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer">About</a></li>
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer">Methodology</a></li>
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/a-propos" target="_blank" rel="noopener noreferrer">Story</a></li>
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer">Agenda</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold">Curriculum</h3>
          <ul className="text-xs text-slate-500 flex flex-col justify-start items-start gap-2">
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering" target="_blank" rel="noopener noreferrer">Bachelor</a></li>
            <li><a className="hover:text-slate-50" href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme" target="_blank" rel="noopener noreferrer">Program</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row justify-center md:justify-between items-start md:items-center text-xs text-slate-500 border-t border-slate-900">
        <p>© {year} <a href="https://github.com/Rwanbt" target="_blank" rel="noopener noreferrer">Rwanbt</a></p>
        <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
      </div>
    </footer>
  );
}
