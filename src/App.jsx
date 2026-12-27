import { Header } from './components/layout/Header';

function App() {
  return (
    <div id="inicio" className="min-h-screen bg-[#fdf3ee] text-neutral-900">
      <Header />

      <main>
        <section id="experiencia" className="mx-auto max-w-7xl px-6 py-20">
          {/* Contenido de Experiencia */}
        </section>

        <section id="proyectos" className="mx-auto max-w-7xl px-6 py-20">
          {/* Contenido de Proyectos */}
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-6 py-20">
          {/* Contenido de Contacto */}
        </section>
      </main>
    </div>
  );
}

export default App;