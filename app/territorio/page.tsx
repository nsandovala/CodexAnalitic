"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";

// Mapa cargado solo en cliente (fix container duplicated)
const CodexMap = dynamic(() => import("./_map"), { ssr: false });

/* ======================================================
   K-MEANS LIGERO • FUNCIONA PERFECTO PARA TU USO
====================================================== */
function kmeans(puntos: any[], k: number) {
  if (!puntos.length || k <= 0) return [];

  // Elegimos los primeros k puntos como centroides iniciales
  let centroids = puntos.slice(0, k);
  const asignaciones = new Array(puntos.length);

  for (let iter = 0; iter < 10; iter++) {
    // Asignar cada punto al centroide más cercano
    for (let i = 0; i < puntos.length; i++) {
      let minDist = Infinity;
      let cluster = 0;

      for (let c = 0; c < k; c++) {
        const dx = puntos[i].lat - centroids[c].lat;
        const dy = puntos[i].lng - centroids[c].lng;
        const dist = dx * dx + dy * dy;

        if (dist < minDist) {
          minDist = dist;
          cluster = c;
        }
      }

      asignaciones[i] = cluster;
    }

    // Recalcular centroides
    for (let c = 0; c < k; c++) {
      const clusterPoints = puntos.filter((_, i) => asignaciones[i] === c);

      if (clusterPoints.length > 0) {
        centroids[c] = {
          lat: clusterPoints.reduce((a, p) => a + p.lat, 0) / clusterPoints.length,
          lng: clusterPoints.reduce((a, p) => a + p.lng, 0) / clusterPoints.length,
        };
      }
    }
  }

  return asignaciones;
}

/* ======================================================
   PÁGINA PRINCIPAL
====================================================== */
export default function TerritorioPage() {
  const [puntos, setPuntos] = useState<any[]>([]);
  const [k, setK] = useState(3);
  const [asignaciones, setAsignaciones] = useState<number[]>([]);
  const [nivel, setNivel] = useState("medio");

  const ejecutarClustering = () => {
    if (!puntos.length) return;
    const result = kmeans(puntos, k);
    setAsignaciones(result);
  };

  const insights = useMemo(() => {
    if (!puntos.length) return ["Agrega puntos al mapa y ejecuta clustering."];

    const total = puntos.length;
    const clusters = new Set(asignaciones).size;

    return [
      `Se detectaron ${clusters} clusters en un total de ${total} puntos.`,
      "Las agrupaciones representan zonas de concentración espacial.",
      nivel === "cientifico"
        ? "A nivel científico, esto se aproxima a métodos de reducción espacial + k-means iterativo."
        : nivel === "medio"
        ? "A nivel analista, interpreta los clusters como sectores con dinámicas territoriales similares."
        : "En nivel básico, cada color representa un grupo de puntos parecidos entre sí."
    ];
  }, [puntos, asignaciones, nivel]);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-2">
        Análisis Territorial — Códex Spatial Engine
      </h1>
      <p className="opacity-70 mb-6">
        Agrega puntos al mapa, selecciona número de clusters y genera análisis territorial.
      </p>

      <CodexMap puntos={puntos} setPuntos={setPuntos} asignaciones={asignaciones} />

      {/* Panel inferior */}
      <section className="mt-8 grid gap-6 lg:grid-cols-3">

        {/* Panel parámetros */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-cyan-600/40">
          <h2 className="font-semibold text-cyan-300 mb-2">Parámetros</h2>

          <label className="text-sm">Número de clusters</label>
          <input
            type="number"
            value={k}
            min={1}
            max={10}
            onChange={(e) => setK(Number(e.target.value))}
            className="input-codex mt-1"
          />

          <button
            onClick={ejecutarClustering}
            className="mt-4 px-4 py-2 bg-cyan-500 text-slate-900 font-semibold rounded-lg hover:bg-cyan-400"
          >
            Ejecutar Clustering
          </button>
        </div>

        {/* Nivel */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-purple-600/40">
          <h2 className="font-semibold text-purple-300 mb-2">Nivel de lectura</h2>

          <div className="flex gap-2">
            {["basico", "medio", "cientifico"].map((n) => (
              <button
                key={n}
                onClick={() => setNivel(n)}
                className={`px-3 py-1 rounded-full text-xs border ${
                  nivel === n
                    ? "bg-purple-400 text-black border-purple-300"
                    : "bg-slate-800 border-purple-600/40 hover:bg-slate-700"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-600/40">
          <h2 className="font-semibold text-emerald-300 mb-2">Insights</h2>

          <ul className="text-sm space-y-2 max-h-60 overflow-auto">
            {insights.map((i, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 mt-1" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
