import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

const socials = [
  { label: "GitHub", href: "https://github.com", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedin },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebook },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#070a12] px-6 py-10 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-base font-bold text-white">
            Talha Sagheer <span className="text-cyan-400">•</span> Elysium
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Full-Stack Web Developer — Next.js, React, Node.js, Express &amp; MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/#about" className="transition hover:text-cyan-400">
            About
          </Link>
          <Link href="/#projects" className="transition hover:text-cyan-400">
            Projects
          </Link>
          <Link href="/#contact" className="transition hover:text-cyan-400">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-400"
            >
              <Icon className="text-base" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
