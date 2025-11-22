import Link from "next/link";

export default function Sidebar() {
  return (
    <nav className="w-64 h-screen bg-black/20 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
        Codex UI
      </h2>

      <ul className="mt-10 space-y-4 text-sm font-medium">
        <li>
          <Link
            href="/dashboard"
            className="block hover:text-cyan-400 transition"
          >
            📊 Dashboard
          </Link>
        </li>

        <li>
          <Link href="/modelamiento" className="block hover:text-purple-400 transition">
            🧠 Modelo Códex
          </Link>
        </li>

        <li>
          <Link href="#" className="block hover:text-blue-400 transition">
            🌍 Análisis Territorial
          </Link>
        </li>

        <li>
          <Link href="#" className="block hover:text-teal-300 transition">
            🔮 Predicciones
          </Link>
        </li>

        <li>
          <Link href="#" className="block hover:text-rose-300 transition">
            ⚙ Configuración
          </Link>
        </li>
      </ul>

      <div className="mt-auto text-xs opacity-50">
        Codex Analitic · {new Date().getFullYear()}
      </div>
    </nav>
  );
}
