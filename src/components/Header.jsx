import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/images/logo.png";

const navLinks = [
  { name: "Home Decor", path: "/home-decor" },
  { name: "Gifting", path: "/gifting" },
  { name: "Corporate", path: "/corporate" },
  { name: "Weddings", path: "/weddings" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 w-full">
      <div className="mx-auto max-w-[1100px] flex items-center justify-between px-5 lg:px-10 py-5">

        <Link to="/">
          <img
            src={logo}
            alt="Sayli Creations"
            className="w-[135px] md:w-[180px] object-contain"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="font-heading text-lg lg:text-xl font-semibold text-white hover:text-brand-cream transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <nav className="absolute top-full left-0 right-0 md:hidden bg-brand-green rounded-xl p-6 flex flex-col gap-5 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-white font-heading text-lg"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}