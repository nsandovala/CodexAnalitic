import Sidebar from "./Sidebar";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen flex">
      <Sidebar />

      {/* CONTENIDO */}
      <section className="flex-1 p-10">
        <h1 className="text-4xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text">
          Panel Codex Analitic
        </h1>

        <p className="mt-3 text-lg max-w-3xl opacity-80 animate-fadeIn">
          Centro de análisis estructural, visualización territorial y simulación de patrones emergentes.
          Este módulo constituye la base del Método Códex Learning Loop™, donde podrás modelar datos,
          generar ecuaciones, visualizar proyecciones y ejecutar loops iterativos.
        </p>

        {/* MÓDULOS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          {/* MODELAMIENTO */}
          <Link href="/modelamiento" className="module-card hover:scale-[1.03] transition-all">
            <img src="/file.svg" alt="icon" className="w-8 h-8 opacity-80 mb-3" />
            <h3 className="module-title">Modelamiento</h3>
            <p className="module-desc">Ecuaciones, estructuras y proyecciones dinámicas.</p>
          </Link>

          {/* TERRITORIO */}
          <Link href="/territorio" className="module-card hover:scale-[1.03] transition-all">
            <img src="/globe.svg" alt="icon" className="w-8 h-8 opacity-80 mb-3" />
            <h3 className="module-title">Territorio</h3>
            <p className="module-desc">Mapas, clusters y correlaciones espaciales.</p>
          </Link>

          {/* PREDICCIÓN */}
          <Link href="/prediccion" className="module-card hover:scale-[1.03] transition-all">
            <img src="/window.svg" alt="icon" className="w-8 h-8 opacity-80 mb-3" />
            <h3 className="module-title">Predicción</h3>
            <p className="module-desc">Riesgos, patrones y loops iterativos.</p>
          </Link>

        </div>
      </section>
    </main>
  );
}
