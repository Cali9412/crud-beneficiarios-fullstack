import type { DocumentoIdentidad } from "../types/types";

const API_URL = "http://localhost:5273/api/documentos";

export async function getDocumentos(): Promise<DocumentoIdentidad[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Error al obtener documentos");
  }
  return response.json();
}

