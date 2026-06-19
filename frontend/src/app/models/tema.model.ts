export interface Tema {
  id: string;
  nombre: string;
  aprendizId: string;
  categoriaId?: string | null;
  creadoEn: string;
  aprendiz?: { id: string; nombre: string };
  categoria?: { id: string; nombre: string; color: string } | null;
}

export interface CreateTemaPayload {
  nombre: string;
  aprendizId: string;
  categoriaId?: string;
}
