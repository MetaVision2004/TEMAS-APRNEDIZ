export interface Categoria {
  id: string;
  nombre: string;
  color: string;
  creadoEn: string;
  temas?: { id: string; nombre: string }[];
}

export interface CreateCategoriaPayload {
  nombre: string;
  color?: string;
}
