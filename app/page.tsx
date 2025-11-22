export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">

 {/* ECUACIÓN CUÁNTICA */}
<p className="equation-quantum">
  <span className="eq-char">•</span>
  <span className="eq-char"> Ċ(t)</span>
  <span className="eq-char"> =</span>
  <span className="eq-char"> α∇²C</span>
  <span className="eq-char"> +</span>
  <span className="eq-char"> βF(x,t)</span>
  <span className="eq-char"> –</span>
  <span className="eq-char"> γR(x,t)</span>
  <span className="eq-char"> +</span>
  <span className="eq-char"> δ·Loop(C)</span>
</p>



  {/* TÍTULO */}
  <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-t from-cyan-400 to-purple-400 text-transparent bg-clip-text animate-fadeIn">
    Método Códex Learning Loop™
  </h1>

  {/* SUBTÍTULO */}
  <p className="mt-6 text-lg md:text-xl max-w-2xl text-center opacity-90 animate-fadeIn">
    Plataforma de análisis estructural y predicción fundada en el Método 
    <span className="text-cyan-400 font-semibold"> Códex Learning Loop™</span>.  
    Un sistema que integra modelamiento estadístico, análisis territorial  
    y detección de patrones emergentes, inspirado en los principios matemáticos  
    que dieron origen a los primeros modelos computacionales de Turing.
  </p>

  {/* BOTÓN CTA */}
  <a
    href="/dashboard"
    className="mt-10 px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 
              text-black font-semibold shadow-lg shadow-cyan-500/30 transition"
  >
    Entrar al Dashboard
  </a>
</main>

  );
}
