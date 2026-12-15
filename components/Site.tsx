"use client";
import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Amostras from "./Amostras";
import { Ambientes, Processo } from "./AmbientesProcesso";
import Entregas from "./Entregas";
import Orcamento from "./Orcamento";
import FaqFooter from "./FaqFooter";
import { MATERIAIS, type Material } from "@/data/site";

export default function Site() {
  const [material, setMaterial] = useState<Material>(MATERIAIS[0]);
  return (
    <main>
      <Header />
      <Hero />
      <Amostras selecionado={material} onSelecionar={setMaterial} />
      <Ambientes />
      <Processo />
      <Entregas />
      <Orcamento material={material} onMaterial={setMaterial} />
      <FaqFooter />
    </main>
  );
}
