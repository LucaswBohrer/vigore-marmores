"use client";
import { useState } from "react";
import { AMBIENTES } from "@/data/site";
import Reveal from "./Reveal";

export function Ambientes() {
  const [ativo, setAtivo] = useState(0);
  return (
    <section id="ambientes" className="veios py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-dourado">CORTE 02 · ONDE A PEDRA VIRA PEÇA</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight text-petroleo md:text-6xl">
            Da ilha da cozinha <em className="text-dourado">à escada do hall.</em>
          </h2>
        </Reveal>
        <div className="mt-12 border-t border-grafite/15">
          {AMBIENTES.map((a, i) => {
            const aberto = ativo === i;
            return (
              <div key={a.nome} className="border-b border-grafite/15">
                <button
                  onClick={() => setAtivo(aberto ? -1 : i)}
                  aria-expanded={aberto}
                  className="flex w-full items-baseline gap-5 py-5 text-left"
                >
                  <span className="font-mono text-xs text-dourado">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`font-display text-3xl font-medium transition md:text-4xl ${
                      aberto ? "text-petroleo" : "text-grafite/55 hover:text-petroleo"
                    }`}
                  >
                    {a.nome}
                  </span>
                  <span className="ml-auto font-mono text-lg text-dourado">{aberto ? "−" : "+"}</span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${aberto ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}
                >
                  <p className="max-w-2xl overflow-hidden pl-10 leading-relaxed text-grafite/80 md:pl-12">
                    {a.detalhe}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const ETAPAS = [
  {
    nome: "Medição",
    detalhe:
      "Tudo começa medindo: a medição técnica no local é o que garante o encaixe perfeito — “na hora de medir uma escada, a precisão é o que garante um resultado perfeito”.",
  },
  {
    nome: "Corte",
    detalhe:
      "A chapa vira peça sob medida na produção da casa — inclusive pedra curvada, que “exige técnica, experiência e visão”, executada pelo artesão Miller.",
  },
  {
    nome: "Acabamento",
    detalhe:
      "Escovado, chanfrado em 45°, rebaixo americano, cuba esculpida e até talhado 100% à mão no Branco Paraná. É aqui que a pedra ganha assinatura.",
  },
  {
    nome: "Instalação",
    detalhe:
      "Equipe de colocação própria fecha a obra: “qualidade em todas as etapas do seu projeto, desde a execução até a instalação no seu ambiente”.",
  },
];

export function Processo() {
  return (
    <section id="processo" className="bg-pedra-2/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-dourado">CORTE 03 · DO BLOCO À BANCADA</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight text-petroleo md:text-6xl">
            Não entregamos apenas pedras. <em className="text-dourado">Entregamos transformação.</em>
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-px border border-grafite/10 bg-grafite/10 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map((e, i) => (
            <li key={e.nome} className="group bg-pedra p-7 transition hover:bg-petroleo">
              <p className="font-mono text-xs tracking-[0.24em] text-dourado">
                {String(i + 1).padStart(2, "0")} / 04
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold text-petroleo transition group-hover:text-pedra">
                {e.nome}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-grafite/75 transition group-hover:text-pedra/80">
                {e.detalhe}
              </p>
            </li>
          ))}
        </ol>
        <Reveal className="mt-10">
          <p className="max-w-3xl border-l-2 border-dourado pl-5 font-display text-2xl italic leading-snug text-petroleo">
            “As rochas nunca saíram e nunca vão sair de moda — são exclusivas,
            já que a natureza nunca as faz iguais.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
