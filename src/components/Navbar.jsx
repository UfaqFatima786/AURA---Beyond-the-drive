import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [["Collection", "#collection"], ["Philosophy", "#philosophy"], ["Craft", "#craft"]];
  return (
    <header className="nav-shell">
      <nav className="nav-inner">
        <a href="#top" className="brand" aria-label="AURA home">AURA<span>®</span></a>
        <div className="hidden md:flex items-center gap-10">
          {links.map(([label, href]) => <a key={label} className="nav-link" href={href}>{label}</a>)}
        </div>
        <a href="#contact" className="nav-cta hidden md:inline-flex">Enquire <ArrowUpRight size={14}/></a>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="mobile-menu md:hidden">
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)}>Enquire ↗</a>
      </div>}
    </header>
  );
}
