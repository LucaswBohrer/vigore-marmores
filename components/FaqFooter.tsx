"use client";
import { useState } from "react";
import { EMAIL, ENDERECO, FAQ, WHATS, WHATS_EXIBIDO } from "@/data/site";
import Reveal from "./Reveal";

export default function FaqFooter() {
  const [aberto, setAberto] = useState(0);
  return (
    <>
      <section id="perguntas" className="veios py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.3em] text-dourado">ACABAMENTO · PERGUNTAS</p>
            <h2 className="mt-4 font-display text-4xl font-medium text-petroleo md:text-5xl">
              Antes de cortar, <em className="text-dourado">pergunte.</em>
            </h2>
          </Reveal>
          <div className="mt-10 border-t border-grafite/15">
            {FAQ.map((f, i) => {
              const open = aberto === i;
              return (
                <div key={f.p} className="border-b border-grafite/15">
                  <button
                    onClick={() => setAberto(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-baseline justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-2xl font-medium text-petroleo">{f.p}</span>
                    <span className="font-mono text-lg text-dourado">{open ? "−" : "+"}</span>
                  </button>
                  <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                    <p className="max-w-2xl overflow-hidden leading-relaxed text-grafite/80">{f.r}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-petroleo-fundo grao py-14 text-pedra">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="font-display text-4xl font-semibold tracking-[0.14em]">VIGORE</p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.32em] text-pedra/60">MÁRMORES E GRANITOS</p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-pedra/75">
                Bancadas sob medida em pedra natural e Dekton — cozinhas,
                banheiros e áreas gourmet em Novo Hamburgo e região.
              </p>
            </div>
            <div className="text-sm leading-loose text-pedra/80">
              <p>{ENDERECO}</p>
              <p>
                WhatsApp{" "}
                <a href={`https://wa.me/${WHATS}`} target="_blank" rel="noreferrer" className="font-semibold text-dourado-vivo">
                  {WHATS_EXIBIDO}
                </a>
              </p>
              <p>
                <a href={`mailto:${EMAIL}`} className="underline decoration-dourado/60 underline-offset-4">
                  {EMAIL}
                </a>
              </p>
              <p className="text-pedra/55">Horários: confirmar pelo WhatsApp.</p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-pedra/15 pt-6 font-mono text-[10px] tracking-wide text-pedra/45">
            <span>© 2026 VIGORE MÁRMORES E GRANITOS · CONCEITO DE SITE</span>
            <span className="border border-dourado/50 px-2.5 py-1 text-dourado-vivo">
              ESBOÇO CONCEITO · LUCAS BOHRER
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
