"use client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Ruler } from "lucide-react";
import { ENDERECO } from "@/data/site";

/* A chapa: um bloco de pedra clara com veios que se desenham e a linha de
   corte cotada — a página inteira é essa chapa sendo cortada em peças. */
export default function Hero() {
  const reduzir = useReducedMotion();
  return (
    <section id="inicio" className="veios relative overflow-hidden pt-[68px]">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:pb-24 md:pt-20">
        <p className="font-mono text-[11px] tracking-[0.3em] text-dourado">
          CHAPA 01 · PEDRA NATURAL E DEKTON · NOVO HAMBURGO/RS
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-[52px] font-medium leading-[1.02] text-petroleo md:text-[84px]">
          Transformamos projetos em realidade,{" "}
          <em className="text-dourado">veio a veio.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-grafite/80">
          Bancadas sob medida em pedra natural e Dekton para cozinhas, banheiros
          e áreas gourmet — com qualidade, precisão e acabamento impecável, da
          medição à instalação.
        </p>

        {/* a chapa com veios e linha de corte */}
        <div className="relative mt-12 border border-grafite/15 bg-[#efe7d7] shadow-[0_24px_60px_-24px_rgba(73,49,24,0.45)]">
          <svg viewBox="0 0 1200 420" className="block h-auto w-full" role="img" aria-label="Chapa de pedra com veios e linha de corte cotada">
            <defs>
              <linearGradient id="chapa" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f3ecdc" />
                <stop offset="55%" stopColor="#eadfc9" />
                <stop offset="100%" stopColor="#e0d0ae" />
              </linearGradient>
            </defs>
            <rect width="1200" height="420" fill="url(#chapa)" />
            {[
              "M-20 90 C 260 60, 420 150, 700 120 S 1080 60, 1240 110",
              "M-20 200 C 300 240, 520 150, 820 210 S 1120 280, 1240 240",
              "M-20 320 C 240 290, 560 360, 860 320 S 1100 260, 1240 300",
              "M180 -20 C 240 120, 160 260, 260 440",
              "M920 -20 C 860 140, 980 280, 900 440",
            ].map((d, i) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke={i % 2 ? "#b9a888" : "#a68d5f"}
                strokeWidth={i % 2 ? 1.4 : 2.2}
                strokeOpacity="0.65"
                initial={reduzir ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.4, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
              />
            ))}
            {/* linha de corte */}
            <motion.line
              x1="760" y1="0" x2="760" y2="420"
              stroke="#0a3d4a" strokeWidth="2" strokeDasharray="10 7"
              initial={reduzir ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            />
            <circle cx="760" cy="210" r="26" fill="#0a3d4a" />
            <text x="760" y="216" textAnchor="middle" fill="#f5efe4" fontSize="15" fontFamily="monospace">✂</text>
            <text x="380" y="396" textAnchor="middle" fill="#7a6f5f" fontSize="15" fontFamily="monospace" letterSpacing="3">BANCADA</text>
            <text x="980" y="396" textAnchor="middle" fill="#7a6f5f" fontSize="15" fontFamily="monospace" letterSpacing="3">ILHA</text>
          </svg>
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="brilho-corte absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          </div>
          <div className="flex items-center justify-between border-t border-grafite/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.22em] text-poeira md:text-[11px]">
            <span>← SOB MEDIDA →</span>
            <span className="hidden sm:inline">MEDIÇÃO · CORTE · ACABAMENTO · INSTALAÇÃO</span>
            <span>{ENDERECO.split("·")[0].trim().toUpperCase()}</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#amostras" className="inline-flex items-center gap-2 bg-dourado px-6 py-3.5 font-semibold text-white transition hover:bg-dourado-vivo">
            Ver as amostras <ArrowDown size={17} />
          </a>
          <a href="#orcamento" className="inline-flex items-center gap-2 border border-petroleo px-6 py-3.5 font-semibold text-petroleo transition hover:bg-petroleo hover:text-pedra">
            <Ruler size={17} /> Montar minha ordem de corte
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px border border-grafite/10 bg-grafite/10 md:grid-cols-4">
          {[
            ["Pedra natural + Dekton", "mármores, granitos, quartzitos"],
            ["Sob medida", "medição técnica no local"],
            ["Acabamento à mão", "talhado, escovado, chanfrado 45°"],
            ["NH e região", "entregas até POA e Gramado"],
          ].map(([t, d]) => (
            <div key={t} className="bg-pedra px-5 py-4">
              <dt className="font-display text-xl font-semibold text-petroleo">{t}</dt>
              <dd className="mt-1 text-sm text-poeira">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
