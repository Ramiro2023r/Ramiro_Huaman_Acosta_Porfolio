const footerData = {
  texto: "Hecho con Next.js · Ramiro Huaman Acosta · 2025",
  links: [
    { label: "GitHub", href: "https://github.com/Ramiro2023r" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ramiro-huaman-acosta/" },
    { label: "Email", href: "mailto:ramirohuamanacosta@gmail.com" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-transparent relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-50" />
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-text-muted">{footerData.texto}</p>
        <div className="flex items-center gap-4">
          {footerData.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs text-text-muted hover:text-accent-cyan transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
