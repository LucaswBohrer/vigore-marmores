"use client";
import { useMemo, useState } from "react";
import { MessageCircle, Scissors } from "lucide-react";
import { MATERIAIS, WHATS, WHATS_EXIBIDO, type Material } from "@/data/site";
import Reveal from "./Reveal";

const AMBIENTES_OP = ["Cozinha / ilha", "Área gourmet", "Banheiro", "Escada / hall", "Lareira", "Lavanderia", "Outro ambiente"];
const MEDIDAS = ["Até 2 m de bancada", "De 2 a 4 m", "Mais de 4 m", "Ainda não medi"];
const CIDADES = ["Novo Hamburgo", "Campo Bom", "São Leopoldo", "Estância Velha", "Porto Alegre", "Outra cidade"];

function Grupo({
  titulo,
  opcoes,
  valor,
  onChange,
}: {
  titulo: string;
  opcoes: string[];
  valor: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="font-mono text-[11px] tracking-[0.26em] text-dourado-vivo">{titulo}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={valor === o}
            className={`border px-3.5 py-2 text-sm font-medium transition ${
              valor === o
                ? "border-dourado-vivo bg-dourado-vivo text-petroleo-fundo"
                : "border-pedra/30 text-pedra/85 hover:border-dourado-vivo hover:text-pedra"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Orcamento({
  material,
  onMaterial,
}: {
  material: Material;
  onMaterial: (m: Material) => void;
}) {
  const [ambiente, setAmbiente] = useState("");
  const [medida, setMedida] = useState("");
  const [cidade, setCidade] = useState("");
  const [nome, setNome] = useState("");

  const completo = ambiente && medida && cidade;
  const mensagem = useMemo(() => {
    const linhas = [
      `Olá, Vigore!${nome ? ` Sou ${nome}.` : ""} Quero um orçamento de pedra sob medida.`,
      `• Ambiente: ${ambiente || "—"}`,
      `• Material: ${material.nome}`,
      `• Medida aproximada: ${medida || "—"}`,
      `• Cidade: ${cidade || "—"}`,
      "Podem me passar os próximos passos e agendar a medição?",
    ];
    return linhas.join("\n");
  }, [ambiente, medida, cidade, nome, material]);

  return (
    <section id="orcamento" className="bg-petroleo-fundo grao py-20 text-pedra md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-dourado-vivo">CORTE 05 · ORDEM DE CORTE</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight md:text-6xl">
            Monte o pedido. <em className="text-dourado-vivo">A pedra faz o resto.</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-pedra/75">
            Quatro escolhas e a ordem cai no WhatsApp da Vigore com a mensagem
            pronta — do jeito que a produção precisa para orçar.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-8">
            <Grupo titulo="01 · AMBIENTE" opcoes={AMBIENTES_OP} valor={ambiente} onChange={setAmbiente} />
            <fieldset>
              <legend className="font-mono text-[11px] tracking-[0.26em] text-dourado-vivo">02 · MATERIAL</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {MATERIAIS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onMaterial(m)}
                    aria-pressed={material.id === m.id}
                    className={`border px-3.5 py-2 text-sm font-medium transition ${
                      material.id === m.id
                        ? "border-dourado-vivo bg-dourado-vivo text-petroleo-fundo"
                        : "border-pedra/30 text-pedra/85 hover:border-dourado-vivo hover:text-pedra"
                    }`}
                  >
                    {m.nome}
                  </button>
                ))}
              </div>
            </fieldset>
            <Grupo titulo="03 · MEDIDA APROXIMADA" opcoes={MEDIDAS} valor={medida} onChange={setMedida} />
            <Grupo titulo="04 · CIDADE DA OBRA" opcoes={CIDADES} valor={cidade} onChange={setCidade} />
            <div>
              <label htmlFor="nome" className="font-mono text-[11px] tracking-[0.26em] text-dourado-vivo">
                SEU NOME (OPCIONAL)
              </label>
              <input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como a Vigore te chama?"
                className="mt-3 w-full max-w-sm border border-pedra/30 bg-transparent px-4 py-3 text-pedra placeholder:text-pedra/40 focus:border-dourado-vivo focus:outline-none"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative bg-pedra p-7 text-grafite shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] md:p-8">
              <div className="flex items-center justify-between border-b border-dashed border-grafite/25 pb-4">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] text-petroleo">
                  <Scissors size={14} className="text-dourado" /> ORDEM DE CORTE
                </p>
                <p className="font-mono text-[11px] text-poeira">VIGORE · NH/RS</p>
              </div>
              <pre className="mt-5 whitespace-pre-wrap font-corpo text-[15px] leading-relaxed">{mensagem}</pre>
              <a
                href={completo ? `https://wa.me/${WHATS}?text=${encodeURIComponent(mensagem)}` : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!completo}
                className={`mt-7 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition ${
                  completo
                    ? "bg-petroleo text-pedra hover:bg-petroleo-fundo"
                    : "pointer-events-none bg-grafite/15 text-grafite/45"
                }`}
              >
                <MessageCircle size={18} />
                {completo ? "Enviar ordem no WhatsApp" : "Complete ambiente, medida e cidade"}
              </a>
              <p className="mt-4 text-center font-mono text-[11px] tracking-wide text-poeira">
                WHATSAPP {WHATS_EXIBIDO} · ALFREDO MULLER, 215 · CANUDOS
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
