
import type { Beneficiario } from "../types/types";

const API_URL = "http://localhost:5273/api/beneficiarios";

export async function getBeneficiarios(): Promise<Beneficiario[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al obtener beneficiarios");
  return res.json();
}

export async function createBeneficiario(beneficiario: Omit<Beneficiario, "id">) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(beneficiario),
  });
  if (!res.ok) throw new Error("Error al crear beneficiario");
  return res.json();
}

export async function updateBeneficiario(id: number, beneficiario: Omit<Beneficiario, "id">) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(beneficiario),
  });
  if (!res.ok) throw new Error("Error al actualizar beneficiario");
  return res.json();
}

export async function deleteBeneficiario(id: number) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar beneficiario");
}
