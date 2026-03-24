"use client";

import { useState } from "react";

const reels = [
  {
    id: "DJ9HfpCNYMM",
    url: "https://www.instagram.com/reel/DJ9HfpCNYMM/",
    title: "Presentación",
    category: "about",
  },
  {
    id: "DVqmo41jHIL",
    url: "https://www.instagram.com/reel/DVqmo41jHIL/",
    title: "Trade",
    category: "lifestyle",
  },
  {
    id: "DUBWTU7DAND",
    url: "https://www.instagram.com/reel/DUBWTU7DAND/",
    title: "Cremas",
    category: "beauty",
  },
  {
    id: "DRhu9UsDCcm",
    url: "https://www.instagram.com/reel/DRhu9UsDCcm/",
    title: "Blaine",
    category: "lifestyle",
  },
  {
    id: "DQb6Cx5DMm5",
    url: "https://www.instagram.com/reel/DQb6Cx5DMm5/",
    title: "Ropa",
    category: "beauty",
  },
];

const categories = ["all", "beauty", "lifestyle", "about"];

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const filteredReels = filter === "all" ? reels : reels.filter((r) => r.category === filter);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("sent"), 1500);
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-cream/80 backdrop-blur-md border-b border-charcoal/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="font-display text-2xl font-semibold text-charcoal tracking-tight">
            Paula Barquin
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#portfolio" className="text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors cursor-pointer">
              Portfolio
            </a>
            <a href="#about" className="text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors cursor-pointer">
              Sobre mí
            </a>
            <a href="#contact" className="text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors cursor-pointer">
              Contacto
            </a>
            <a
              href="https://www.instagram.com/paulabarquin.ugc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal/60 hover:text-rose transition-colors cursor-pointer"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-44 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose font-medium mb-6 animate-fade-in-up opacity-0">
                UGC Creator · Spain
              </p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-charcoal leading-[0.95] mb-8 animate-fade-in-up opacity-0 animation-delay-200">
                Contenido<br />
                <span className="italic font-light text-rose">que conecta</span>
              </h1>
              <p className="text-lg md:text-xl text-charcoal/70 max-w-md leading-relaxed mb-10 animate-fade-in-up opacity-0 animation-delay-400">
                Creo contenido auténtico para marcas de decoración, lifestyle y beauty. 
                Cada pieza cuenta una historia que resuena con tu audiencia.
              </p>
              <div className="flex gap-4 animate-fade-in-up opacity-0 animation-delay-600">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-charcoal text-cream px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-wine transition-colors duration-200 cursor-pointer"
                >
                  Hablemos
                  <ArrowIcon />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 border border-charcoal/20 text-charcoal px-7 py-3.5 text-sm font-medium tracking-wide hover:border-charcoal/60 transition-colors duration-200 cursor-pointer"
                >
                  Ver portfolio
                </a>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="aspect-[3/4] bg-blush/40 rounded-sm overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-cream/90 backdrop-blur-sm p-6 rounded-sm">
                    <p className="font-display text-2xl text-charcoal italic">&ldquo;Decoración · Lifestyle · Beauty&rdquo;</p>
                    <p className="text-sm text-charcoal/50 mt-2">Psicóloga & Creadora UGC</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-rose/30" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-rose/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-charcoal/10 py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Sectores", value: "Deco · Beauty · Lifestyle" },
            { label: "Formación", value: "Psicología" },
            { label: "Ubicación", value: "España" },
            { label: "Perfil", value: "@paulabarquin.ugc" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-xs uppercase tracking-[0.2em] text-charcoal/40 mb-1">{s.label}</p>
              <p className="font-display text-lg text-charcoal">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose font-medium mb-3">Portfolio</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal">
                Mis <span className="italic">trabajos</span>
              </h2>
            </div>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-all duration-200 cursor-pointer ${
                    filter === cat
                      ? "bg-charcoal text-cream"
                      : "bg-transparent text-charcoal/50 hover:text-charcoal border border-charcoal/10 hover:border-charcoal/30"
                  }`}
                >
                  {cat === "all" ? "Todo" : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReels.map((reel, i) => (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block bg-white border border-charcoal/5 hover:border-rose/30 transition-all duration-300 cursor-pointer overflow-hidden"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="aspect-[9/16] relative bg-blush/20">
                  <iframe
                    src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                    className="w-full h-full border-0 pointer-events-none"
                    loading="lazy"
                    title={reel.title}
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300 pointer-events-none" />
                </div>
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <h3 className="font-display text-xl text-charcoal">{reel.title}</h3>
                    <p className="text-xs uppercase tracking-[0.15em] text-charcoal/40 mt-1">{reel.category}</p>
                  </div>
                  <div className="w-8 h-8 flex items-center justify-center text-charcoal/30 group-hover:text-rose transition-colors duration-200">
                    <ArrowIcon />
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://www.instagram.com/paulabarquin.ugc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-charcoal/60 hover:text-rose transition-colors duration-200 cursor-pointer font-medium text-sm"
            >
              <InstagramIcon />
              Ver más en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 md:py-32 px-6 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose font-medium mb-6">Sobre mí</p>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8">
                Paula Barquin<br />
                <span className="italic text-blush">Creadora UGC</span>
              </h2>
              <div className="space-y-5 text-cream/70 leading-relaxed">
                <p>
                  Soy psicóloga de formación y creadora de contenido por vocación. 
                  Entiendo lo que mueve a las personas — y lo traduzco en contenido 
                  que conecta de verdad con tu audiencia.
                </p>
                <p>
                  Me especializo en crear contenido auténtico para marcas de 
                  <strong className="text-cream font-medium"> decoración, lifestyle y beauty</strong>. 
                  Cada vídeo, cada foto, cada historia está pensada para transmitir 
                  cercanía y generar confianza.
                </p>
                <p>
                  Creo en el contenido real, sin filtros exagerados ni guiones forzados. 
                  El tipo de contenido que harías scroll atrás para volver a ver.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "✨", title: "Decoración", desc: "Hogares con alma" },
                { icon: "🧴", title: "Beauty", desc: "Producto real, review real" },
                { icon: "🏡", title: "Lifestyle", desc: "Lo cotidiano, bonito" },
                { icon: "📱", title: "Reels & Stories", desc: "Formato nativo IG" },
              ].map((s) => (
                <div key={s.title} className="bg-cream/5 border border-cream/10 p-6 hover:border-rose/30 transition-colors duration-200">
                  <p className="text-3xl mb-3">{s.icon}</p>
                  <h3 className="font-display text-lg text-cream mb-1">{s.title}</h3>
                  <p className="text-xs text-cream/40">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-rose font-medium mb-6">Contacto</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal mb-4">
            ¿Trabajamos <span className="italic">juntos</span>?
          </h2>
          <p className="text-charcoal/60 mb-12 max-w-md mx-auto">
            Si tu marca busca contenido auténtico que conecte, escríbeme. 
            Cuéntame tu proyecto y vemos cómo puedo ayudarte.
          </p>

          {formStatus === "sent" ? (
            <div className="py-16 border border-rose/20 bg-rose/5">
              <p className="font-display text-2xl text-charcoal mb-2">¡Mensaje enviado!</p>
              <p className="text-charcoal/50 text-sm">Te responderé lo antes posible ✨</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="text-left space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2 font-medium">
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-charcoal/20 py-3 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-rose transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2 font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-transparent border-b border-charcoal/20 py-3 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-rose transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="brand" className="block text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2 font-medium">
                  Marca / Empresa
                </label>
                <input
                  id="brand"
                  name="brand"
                  type="text"
                  className="w-full bg-transparent border-b border-charcoal/20 py-3 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-rose transition-colors"
                  placeholder="Nombre de tu marca"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2 font-medium">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-charcoal/20 py-3 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-rose transition-colors resize-none"
                  placeholder="Cuéntame sobre tu proyecto..."
                />
              </div>
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="inline-flex items-center gap-2 bg-charcoal text-cream px-10 py-4 text-sm font-medium tracking-wide hover:bg-wine transition-colors duration-200 cursor-pointer disabled:opacity-50"
                >
                  {formStatus === "sending" ? "Enviando..." : "Enviar mensaje"}
                  {formStatus === "idle" && <ArrowIcon />}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-charcoal/10 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-display text-lg text-charcoal">Paula Barquin</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/paulabarquin.ugc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal/40 hover:text-rose transition-colors cursor-pointer"
            >
              <InstagramIcon />
            </a>
            <a
              href="mailto:hola@paulabarquin.com"
              className="text-charcoal/40 hover:text-rose transition-colors cursor-pointer"
            >
              <MailIcon />
            </a>
          </div>
          <p className="text-xs text-charcoal/30">© {new Date().getFullYear()} Todos los derechos reservados</p>
        </div>
      </footer>
    </main>
  );
}
