"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Send } from "lucide-react";

const contactData = {
  titulo: "¿Hablamos?",
  subtitulo:
    "Estoy disponible para oportunidades laborales, proyectos freelance o simplemente para conectar.",
  email: "ramirohuamanacosta@gmail.com",
  sociales: [
    {
      label: "GitHub",
      url: "https://github.com/Ramiro2023r",
      icono: "github",
      descripcion: "Ver mis proyectos",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ramiro-huaman-acosta/",
      icono: "linkedin",
      descripcion: "Conectar profesionalmente",
    },
  ],
};

const socialIcons: Record<string, React.ReactNode> = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={28} height={28} role="img" aria-label="GitHub">
      <title>GitHub</title>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={28} height={28} role="img" aria-label="LinkedIn">
      <title>LinkedIn</title>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // TODO: integrar con Resend o EmailJS
    console.log("Form submitted:", form);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-4 bg-bg-secondary">
      <div className="max-w-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-gradient mb-3">
            {contactData.titulo}
          </h2>
          <p className="font-body text-base text-text-muted mb-10">
            {contactData.subtitulo}
          </p>

          <div
            onClick={handleCopy}
            className="glass-card inline-flex items-center gap-3 px-5 py-4 cursor-pointer hover:border-accent-cyan transition-colors mb-10 max-w-full"
          >
            <span className="font-mono text-xs sm:text-sm text-text-primary truncate min-w-0">
              {contactData.email}
            </span>
            {copied ? (
              <Check size={16} className="text-green-500" />
            ) : (
              <Copy size={16} className="text-text-muted" />
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {contactData.sociales.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex flex-col items-center gap-2 px-6 py-5 min-w-[140px] flex-1 sm:flex-none max-w-full hover:border-accent-cyan hover:shadow-[var(--glow-hover)] transition-all"
              >
                <span className="text-accent-cyan">
                  {socialIcons[social.icono]}
                </span>
                <span className="font-body font-medium text-sm text-text-primary">
                  {social.label}
                </span>
                <span className="font-body text-xs text-text-muted">
                  {social.descripcion}
                </span>
              </a>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <input
                type="text"
                placeholder="Nombre"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-bg-glass border border-border-glass rounded-lg px-4 py-3 font-body text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-bg-glass border border-border-glass rounded-lg px-4 py-3 font-body text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors"
              />
            </div>
            <div>
              <textarea
                placeholder="Mensaje"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full bg-bg-glass border border-border-glass rounded-lg px-4 py-3 font-body text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-cyan transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={sending || sent}
              className="w-full glow-btn flex items-center justify-center gap-2"
            >
              {sending ? (
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : sent ? (
                "¡Gracias! Te responderé pronto"
              ) : (
                <>
                  Enviar mensaje <Send size={16} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
