"use client";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { MATERIAIS, type Material } from "@/data/site";
import Reveal from "./Reveal";

export function textura(m: Material): React.CSSProperties {
  return {
    backgroundColor: m.base,
    backgroundImage: `
      radial-gradient(ellipse 80% 50% at 20% 15%, ${m.veio2}66, transparent 60%),
      radial-gradient(ellipse 60% 45% at 85% 85%, ${m.veio}55, transparent 60%),
      repeating-linear-gradient(115deg, transparent 0 46px, ${m.veio}38 46px 47.5px, transparent 47.5px 110px),
      repeating-linear-gradient(28deg, transparent 0 70px, ${m.veio2}30 70px 71px, transparent 71px 150px)`,
  };
}

export default function Amostras({
  selecionado,
  onSelecionar,
}: {
  selecionado: Material;
  onSelecionar: (m: Material) => void;
}) {
  return (
    <section id="amostras" className="bg-petroleo-fundo grao py-20 text-pedra md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-dourado-vivo">CORTE 01 · AMOSTRAS DA CHAPA</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight md:text-6xl">
            Escolha a pedra pelo veio, <em className="text-dourado-vivo">não pelo catálogo.</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-pedra/75">
            Seis materiais que a Vigore já entregou em obra real. Toque numa
            amostra para ver onde ela trabalha — ela já fica separada na sua
            ordem de corte.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* amostras encostadas, como chapas no cavalete */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MATERIAIS.map((m, i) => {
              const ativo = m.id === selecionado.id;
              return (
                <button
                  key={m.id}
                  onClick={() => onSelecionar(m)}
                  aria-pressed={ativo}
                  className={`group relative aspect-[3/4] overflow-hidden text-left transition duration-300 ${
                    ativo ? "ring-2 ring-dourado-vivo ring-offset-2 ring-offset-petroleo-fundo" : "hover:-translate-y-1"
                  }`}
                  style={{ ...textura(m), transform: ativo ? undefined : `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}
                >
                  <span
                    className={`absolute inset-x-0 bottom-0 p-3 ${m.textoClaro ? "text-white" : "text-grafite"}`}
                  >
                    <span className="block font-mono text-[9px] tracking-[0.24em] opacity-70">
                      {String(i + 1).padStart(2, "0")} · {m.familia.toUpperCase()}
                    </span>
                    <span className="mt-1 block font-display text-lg font-semibold leading-tight">{m.nome}</span>
                  </span>
                  {ativo && (
                    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-dourado-vivo text-petroleo-fundo">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.article
                key={selecionado.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="border border-pedra/15 bg-petroleo/60 p-7 md:p-9"
              >
                <p className="font-mono text-[11px] tracking-[0.28em] text-dourado-vivo">
                  {selecionado.familia.toUpperCase()}
                </p>
                <h3 className="mt-3 font-display text-4xl font-medium leading-tight">{selecionado.nome}</h3>
                <p className="mt-4 leading-relaxed text-pedra/80">{selecionado.descricao}</p>
                <p className="mt-6 border-t border-pedra/15 pt-5 text-sm">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-pedra/50">ONDE TRABALHA&nbsp;&nbsp;</span>
                  <span className="font-medium text-dourado-vivo">{selecionado.onde}</span>
                </p>
                <a
                  href="#orcamento"
                  className="mt-7 inline-block bg-dourado px-5 py-3 text-sm font-semibold text-white transition hover:bg-dourado-vivo"
                >
                  Pedir orçamento em {selecionado.nome}
                </a>
              </motion.article>
            </AnimatePresence>
            <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-wide text-pedra/45">
              AMOSTRAS ILUSTRATIVAS GERADAS EM TEXTURA — A CHAPA REAL VOCÊ ESCOLHE
              NA VIGORE, PORQUE A NATUREZA NUNCA FAZ DUAS IGUAIS.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
