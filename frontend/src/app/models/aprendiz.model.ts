import { Tema } from './tema.model';

export interface Aprendiz {
  id: string;
  nombre: string;
  creadoEn: string;
  temas?: Tema[];
}

export interface CreateAprendizPayload {
  nombre: string;
}
