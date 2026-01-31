import { useState, useEffect } from "react";
import type { Beneficiario } from "../types/types";
import { getBeneficiarios, deleteBeneficiario } from "../api/beneficiariosApi";
import BeneficiarioForm from "./BeneficiarioForm";

export default function BeneficiariosList() {
  const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
  const [editBeneficiario, setEditBeneficiario] = useState<Beneficiario | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadBeneficiarios = () => getBeneficiarios().then(setBeneficiarios);

  useEffect(() => {
    loadBeneficiarios();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("¿Eliminar beneficiario?")) {
      await deleteBeneficiario(id);
      loadBeneficiarios();
    }
  };

  return (
    <div className="bg-white rounded shadow">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="font-semibold text-slate-700">Listado</h2>
        <button
          onClick={() => { setEditBeneficiario(null); setShowForm(true); }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Nuevo
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left">Nombre</th>
              <th className="px-4 py-3 text-left">Documento</th>
              <th className="px-4 py-3">Sexo</th>
              <th className="px-4 py-3">Nacimiento</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {beneficiarios.map(b => (
              <tr key={b.id} className="border-t hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">
                  {b.nombres} {b.apellidos}
                </td>
                <td className="px-4 py-3">{b.numeroDocumento}</td>
                <td className="px-4 py-3 text-center">{b.sexo}</td>
                <td className="px-4 py-3 text-center">{b.fechaNacimiento}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button
                    onClick={() => { setEditBeneficiario(b); setShowForm(true); }}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl p-6 rounded shadow-lg">
            <BeneficiarioForm
              editBeneficiario={editBeneficiario || undefined}
              onCancelEdit={() => setShowForm(false)}
              onBeneficiarioAdded={() => {
                loadBeneficiarios();
                setShowForm(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
