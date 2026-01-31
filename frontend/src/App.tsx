
import BeneficiariosList from "./components/BeneficiariosList";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-800">
            Gestión de Beneficiarios
          </h1>
          <p className="text-slate-500 text-sm">
            Administración y control de beneficiarios registrados
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        <BeneficiariosList />
      </main>
    </div>
  );
}

export default App;
