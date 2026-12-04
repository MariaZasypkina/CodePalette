import React from "react";
import { Link } from "react-router-dom";

const socials = [
  { label: "GitHub", href: "https://github.com/MariaZasypkina" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/maria-zasypkina",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/creativecodepalette/",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/100067663824684",
  },
];

export default function Footer() {
  return (
    <footer className="header-wrapper text-sage-dark text-center py-4">
      <div className="flex justify-center gap-6 mb-2">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-lavender underline"
          >
            {social.label}
          </a>
        ))}
      </div>
      <h5>
        © 2026 Creative Code Palette. A project by CCP Studio. All rights
        reserved.
      </h5>
      <nav className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium">
        <Link to="/services" className="hover:text-lavender">
          Services
        </Link>
        <Link to="/pricing" className="hover:text-lavender">
          Pricing
        </Link>
        <Link to="/projects" className="hover:text-lavender">
          Projects
        </Link>
        <Link to="/blog" className="hover:text-lavender">
          Blog
        </Link>
        <Link to="/about" className="hover:text-lavender">
          About Us
        </Link>
        <Link to="/contact" className="hover:text-lavender">
          Contact
        </Link>
      </nav>
    </footer>
  );
}
