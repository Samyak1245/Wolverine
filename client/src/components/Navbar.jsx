import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="TimeVariance Home">
          <span className="brand-mark">TV</span>
          <span>TimeVariance</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#services">Services</a>
          <a href="#industries">Solutions</a>
          <a href="#team">Founders</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="btn btn-primary">
          Book a Free Demo <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
