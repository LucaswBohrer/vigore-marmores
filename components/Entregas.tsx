"use client";
import { Camera } from "lucide-react";
import { ENTREGAS } from "@/data/site";
import { LOGO } from "@/data/logo";
import Reveal from "./Reveal";

export default function Entregas() {
  return (
    <section id="entregas" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.3em] text-dourado">CORTE 04 · OBRAS ENTREGUES</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-petroleo md:text-5xl">
              Quem projeta, <em className="text-dourado">confia a pedra aqui.</em>
            </h2>
            <p className="mt-5 leading-relaxed text-grafite/80">
              Arquitetos, lojas de móveis planejados e construtoras da região
              assinam as entregas ao lado — cada uma registrada no Instagram da
              Vigore, com material e parceiro nomeados.
            </p>
            <div className="mt-8 flex items-center gap-4 border border-grafite/10 bg-white/60 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="Logo Vigore Mármores e Granitos" className="h-11 w-auto rounded-sm" />
              <p className="text-sm leading-relaxed text-grafite/75">
                <strong className="text-petroleo">Vigore Mármores e Granitos</strong>
                <br />
                Alfredo Muller, 215 · Canudos · Novo Hamburgo/RS
              </p>
            </div>
            <div className="mt-4 flex aspect-[16/7] flex-col items-center justify-center gap-2 border border-dashed border-grafite/25 bg-pedra-2/50 text-center">
              <Camera size={22} className="text-poeira" />
              <p className="max-w-[260px] font-mono text-[10px] leading-relaxed tracking-wide text-poeira">
                ESPAÇO RESERVADO PARA FOTOS REAIS DAS OBRAS, COM AUTORIZAÇÃO
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="border-t border-grafite/15">
              {ENTREGAS.map((e) => (
                <li
                  key={e.obra + e.parceiro}
                  className="group flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-grafite/15 py-4 transition hover:bg-white/50"
                >
                  <span className="font-display text-2xl font-medium text-petroleo">{e.obra}</span>
                  <span className="text-sm text-grafite/70">com {e.parceiro}</span>
                  <span className="ml-auto font-mono text-[11px] tracking-wide text-poeira">
                    {e.cidade.toUpperCase()}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-poeira">
              E mais: lareira em São Gabriel com a Móveis Arara, banho em Preto
              Via Láctea e lavanderia com Bruna de Lima Arquitetura, cozinha em
              Paraná Monte Vitta com Ana Becker — o feed completo está em{" "}
              <a
                href="https://www.instagram.com/vigoremarmores/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-petroleo underline decoration-dourado decoration-2 underline-offset-4"
              >
                @vigoremarmores
              </a>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
