import { useState, useEffect } from "react";
import type { Beneficiario, DocumentoIdentidad } from "../types/types";
import { createBeneficiario, updateBeneficiario } from "../api/beneficiariosApi";
import { getDocumentos } from "../api/documentosApi";

interface Props {
  onBeneficiarioAdded: () => void;
  editBeneficiario?: Beneficiario;
  onCancelEdit?: () => void;
}

export default function BeneficiarioForm({
  onBeneficiarioAdded,
  editBeneficiario,
  onCancelEdit,
}: Props) {
  const [nombres, setNombres] = useState(editBeneficiario?.nombres || "");
  const [apellidos, setApellidos] = useState(editBeneficiario?.apellidos || "");
  const [documentoId, setDocumentoId] = useState(editBeneficiario?.documentoIdentidadId || 0);
  const [numeroDocumento, setNumeroDocumento] = useState(editBeneficiario?.numeroDocumento || "");
  const [fechaNacimiento, setFechaNacimiento] = useState(editBeneficiario?.fechaNacimiento || "");
  const [sexo, setSexo] = useState<'M' | 'F'>(editBeneficiario?.sexo || 'M');
  const [documentos, setDocumentos] = useState<DocumentoIdentidad[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getDocumentos().then(setDocumentos);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const doc = documentos.find(d => d.id === documentoId);
    if (!doc) return setError("Seleccione un tipo de documento válido");

    if (numeroDocumento.length !== doc.longitud)
      return setError(`El documento debe tener ${doc.longitud} caracteres`);

    if (doc.soloNumeros && !/^\d+$/.test(numeroDocumento))
      return setError("Solo se permiten números");

    const payload = {
      nombres,
      apellidos,
      documentoIdentidadId: documentoId,
      numeroDocumento,
      fechaNacimiento,
      sexo,
    };

    try {
      if (editBeneficiario) {
        await updateBeneficiario(editBeneficiario.id, payload);
        onCancelEdit?.();
      } else {
        await createBeneficiario(payload);
      }

      onBeneficiarioAdded();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-lg font-semibold text-slate-800">
        {editBeneficiario ? "Editar Beneficiario" : "Nuevo Beneficiario"}
      </h2>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded border border-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Nombres</label>
          <input
            className="input"
            value={nombres}
            onChange={e => setNombres(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Apellidos</label>
          <input
            className="input"
            value={apellidos}
            onChange={e => setApellidos(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Tipo de documento</label>
          <select
            className="input"
            value={documentoId}
            onChange={e => setDocumentoId(Number(e.target.value))}
          >
            <option value={0}>Seleccione</option>
            {documentos.map(d => (
              <option key={d.id} value={d.id}>
                {d.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Número de documento</label>
          <input
            className="input"
            value={numeroDocumento}
            onChange={e => setNumeroDocumento(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Fecha de nacimiento</label>
          <input
            type="date"
            className="input"
            value={fechaNacimiento}
            onChange={e => setFechaNacimiento(e.target.value)}
          />
        </div>

        <div>
          <label className="label">Sexo</label>
          <select
            className="input"
            value={sexo}
            onChange={e => setSexo(e.target.value as 'M' | 'F')}
          >
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        {onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-4 py-2 rounded bg-slate-200 hover:bg-slate-300 transition"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="px-5 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Guardar
        </button>
      </div>
    </form>
  );
}
