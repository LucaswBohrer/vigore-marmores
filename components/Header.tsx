"use client";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { LOGO } from "@/data/logo";
import { WHATS } from "@/data/site";

const LINKS = [
  { href: "#amostras", rotulo: "Amostras" },
  { href: "#ambientes", rotulo: "Ambientes" },
  { href: "#processo", rotulo: "Processo" },
  { href: "#entregas", rotulo: "Entregas" },
  { href: "#orcamento", rotulo: "Orçamento" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-grafite/10 bg-pedra/90 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Vigore Mármores e Granitos" className="h-10 w-auto rounded-sm" />
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-grafite/80 transition hover:text-petroleo">
              {l.rotulo}
            </a>
          ))}
          <a
            href={`https://wa.me/${WHATS}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-petroleo px-4 py-2.5 text-sm font-semibold text-pedra transition hover:bg-petroleo-fundo"
          >
            <MessageCircle size={16} /> Orçamento
          </a>
        </nav>
        <button
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="p-2 text-petroleo md:hidden"
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {aberto && (
        <nav className="border-t border-grafite/10 bg-pedra px-5 py-4 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setAberto(false)}
              className="block py-2.5 font-display text-2xl text-petroleo"
            >
              {l.rotulo}
            </a>
          ))}
          <a
            href={`https://wa.me/${WHATS}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 bg-petroleo px-4 py-3 text-sm font-semibold text-pedra"
          >
            <MessageCircle size={16} /> Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
