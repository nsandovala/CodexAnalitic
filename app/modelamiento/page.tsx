"use client";

import { useMemo, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  ChartTooltip,
  Legend
);

// -----------------------------------------
//   COMPONENTE DE TOOLTIP CODEx
// -----------------------------------------
function InfoTip({ title, text }: { title: string; text: string }) {
  return (
    <span className="relative inline-flex items-center gap-1 text-xs text-cyan-200 cursor-help group">
      <span className="w-4 h-4 rounded-full border border-cyan-300 flex items-center justify-center text-[10px] bg-slate-950/70">
        ?
      </span>

      {/* Tooltip */}
      <span className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden w-72 -translate-x-1/2 rounded-xl border border-cyan-500/40 bg-slate-950/95 p-3 text-[11px] shadow-xl shadow-cyan-500/30 group-hover:block">
        <span className="mb-1 block font-semibold text-cyan-200">{title}</span>
        <span className="text-slate-100">{text}</span>
      </span>
    </span>
  );
}

type NivelCodex = "basico" | "medio" | "cientifico";

// -----------------------------------------
//   PAGINA PRINCIPAL
// -----------------------------------------
export default function ModelamientoPage() {
  // Parámetros
  const [alpha, setAlpha] = useState("5");
  const [beta, setBeta] = useState("10");
  const [gamma, setGamma] = useState("10");
  const [delta, setDelta] = useState("100");

  // Contexto
  const [contexto, setContexto] = useState(
    "Evaluar estabilidad de un sistema ante cambios externos y retroalimentación interna."
  );

  // Nivel
  const [nivel, setNivel] = useState<NivelCodex>("basico");

  // Resultados
  const [resultados, setResultados] = useState<number[]>([]);

  // -----------------------------------------
  //   FUNCIÓN CODEx — LOOP PRINCIPAL
  // -----------------------------------------
  const ejecutarLoop = () => {
    const a = Number(alpha) || 0;
    const b = Number(beta) || 0;
    const g = Number(gamma) || 0;
    const d = Number(delta) || 0;

    const puntos: number[] = [];
    let C = a;

    for (let t = 0; t < 50; t++) {
      const entorno = b * Math.sin((t / 8) * Math.PI * 0.6);
      const friccion = g * 0.03;
      const feedback = d * 0.001 * (t / 8);

      C = C + entorno - friccion + feedback;

      // Evita valores gigantes o indefinidos
      if (!Number.isFinite(C)) C = 0;

      puntos.push(Number(C.toFixed(2)));
    }

    setResultados(puntos);
  };

  // -----------------------------------------
  //   CHART — DATOS
  // -----------------------------------------
  const labels = useMemo(
    () => resultados.map((_, idx) => idx + 1),
    [resultados]
  );

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "C(t)",
          data: resultados,
          borderColor: "#22d3ee",
          backgroundColor: "#22d3ee",
          borderWidth: 2,
          tension: 0.32,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    }),
    [labels, resultados]
  );

  const chartOptions = {
    responsive: true,
    animation: { duration: 600 },
    scales: {
      x: {
        ticks: { color: "#94a3b8", font: { size: 10 } },
        grid: { color: "rgba(148,163,184,0.08)" },
      },
      y: {
        ticks: { color: "#94a3b8", font: { size: 10 } },
        grid: { color: "rgba(148,163,184,0.1)" },
      },
    },
    plugins: { legend: { display: false } },
  };

  // -----------------------------------------
  //   INSIGHTS AUTOMÁTICOS CODEx
  // -----------------------------------------
  const insights = useMemo(() => {
    if (!resultados.length) {
      return [
        "Ajusta los parámetros y pulsa “Ejecutar Loop”.",
        "Usa el contexto para especificar qué fenómeno deseas analizar.",
      ];
    }

    const inicio = resultados[0];
    const fin = resultados[resultados.length - 1];
    const max = Math.max(...resultados);
    const min = Math.min(...resultados);

    const list: string[] = [];

    list.push(`Contexto declarado: ${contexto}`);

    // Tendencia
    if (fin > inicio) {
      list.push("Tendencia ascendente: el sistema acumula intensidad.");
    } else if (fin < inicio) {
      list.push("Tendencia descendente: pérdida de intensidad o estabilización.");
    } else {
      list.push("El sistema oscila en un rango relativamente estable.");
    }

    // Rango
    list.push(`Volatilidad: entre ${min.toFixed(2)} y ${max.toFixed(2)}.`);

    // Nivel
    if (nivel === "basico") {
      list.push("Nivel Básico: C(t) representa la fuerza del fenómeno en cada iteración.");
    }
    if (nivel === "medio") {
      list.push("Nivel Analista: interpreta C(t) como un índice sintético del fenómeno.");
    }
    if (nivel === "cientifico") {
      list.push(
        "Nivel Research: puedes comparar C(t) con modelos discretos, sistemas dinámicos o EDP simplificadas."
      );
    }

    return list;
  }, [resultados, contexto, nivel]);

  // -----------------------------------------
  //   RENDER
  // -----------------------------------------
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 px-6 pt-10 pb-20">
      <div className="max-w-6xl mx-auto">

        {/* TÍTULO */}
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
          Modelo Códex — Simulación
        </h1>

        <p className="mt-2 opacity-80 max-w-2xl">
          Explora cómo se comporta la intensidad C(t) al variar los parámetros
          estructurales del Método Códex Learning Loop™.
        </p>

        {/* CONTENIDO PRINCIPAL */}
        <div className="grid lg:grid-cols-[2fr,1fr] gap-10 mt-10">

          {/* PANEL DE CONTROL */}
          <div className="space-y-6">

            {/* PARÁMETROS */}
            <div className="grid md:grid-cols-2 gap-4">

              {/* α */}
              <label className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold text-cyan-100">
                    α — Intensidad inicial
                  </span>
                  <InfoTip
                    title="α — Estado inicial"
                    text="Define la magnitud con la que parte el fenómeno: capital, casos, energía, demanda inicial."
                  />
                </div>
                <input
                  type="number"
                  className="input-codex"
                  value={alpha}
                  onChange={(e) => setAlpha(e.target.value)}
                  placeholder="Ej: 5"
                />
              </label>

              {/* β */}
              <label className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold text-cyan-100">
                    β — Fuerza del entorno
                  </span>
                  <InfoTip
                    title="β — presión externa"
                    text="Representa cuánto afecta el entorno al sistema: mercado, clima, política, redes sociales."
                  />
                </div>
                <input
                  type="number"
                  className="input-codex"
                  value={beta}
                  onChange={(e) => setBeta(e.target.value)}
                  placeholder="Ej: 10"
                />
              </label>

              {/* γ */}
              <label className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold text-cyan-100">
                    γ — Resistencia / fricción
                  </span>
                  <InfoTip
                    title="γ — disipación"
                    text="Cuánto frena el sistema: burocracia, costos, desgaste o saturación interna."
                  />
                </div>
                <input
                  type="number"
                  className="input-codex"
                  value={gamma}
                  onChange={(e) => setGamma(e.target.value)}
                  placeholder="Ej: 10"
                />
              </label>

              {/* δ */}
              <label className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <span className="font-semibold text-cyan-100">
                    δ — Retroalimentación (Loop)
                  </span>
                  <InfoTip
                    title="δ — amplificación interna"
                    text="Fuerza con la que los cambios se realimentan internamente: boca-a-boca, automatización, ciclos."
                  />
                </div>
                <input
                  type="number"
                  className="input-codex"
                  value={delta}
                  onChange={(e) => setDelta(e.target.value)}
                  placeholder="Ej: 100"
                />
              </label>
            </div>

            {/* CONTEXTO */}
            <label className="flex flex-col gap-2 text-sm">
              <span className="font-semibold text-cyan-100">
                Contexto de análisis
              </span>
              <textarea
                className="input-codex min-h-[70px] resize-none"
                value={contexto}
                onChange={(e) => setContexto(e.target.value)}
                placeholder="Ej: Evaluar demanda en un barrio nuevo."
              />
            </label>

            {/* NIVELES */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "basico", label: "Básico" },
                { id: "medio", label: "Medio" },
                { id: "cientifico", label: "Científico" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  className={`px-4 py-1 rounded-full text-sm ${
                    nivel === opt.id
                      ? "bg-cyan-400 text-slate-950 shadow-lg"
                      : "bg-slate-900 text-cyan-200 border border-cyan-400/40"
                  }`}
                  onClick={() => setNivel(opt.id as NivelCodex)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* BOTÓN */}
            <button
              onClick={ejecutarLoop}
              className="mt-2 inline-block px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-semibold shadow-[0_0_15px_rgba(34,211,238,0.7)] transition"
            >
              Ejecutar Loop
            </button>
          </div>

          {/* PANEL DE INSIGHTS */}
          <aside className="border border-purple-500/30 bg-slate-950/80 rounded-3xl p-6 shadow-[0_0_25px_rgba(147,51,234,0.4)]">
            <h3 className="text-purple-200 font-semibold uppercase text-sm">
              Panel Codex de Insights
            </h3>

            <ul className="mt-4 space-y-2 text-sm">
              {insights.map((i, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-cyan-400"></span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* GRAFICO */}
        <div className="mt-10 border border-cyan-500/30 bg-slate-950/70 rounded-3xl p-6 shadow-[0_0_25px_rgba(8,47,73,0.8)]">
          <h2 className="text-sm text-cyan-200 font-semibold uppercase tracking-wide mb-3">
            Curva C(t) — Evolución del sistema
          </h2>

          {resultados.length === 0 ? (
            <p className="text-sm opacity-70">
              Ajusta parámetros y ejecuta el loop para ver la curva.
            </p>
          ) : (
            <Line data={chartData} options={chartOptions as any} />
          )}
        </div>
      </div>
    </main>
  );
}
