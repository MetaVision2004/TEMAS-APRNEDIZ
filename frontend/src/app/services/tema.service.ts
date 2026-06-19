import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateTemaPayload, Tema } from '../models/tema.model';

export interface TopTema {
  posicion: number;
  id: string;
  nombre: string;
  aprendiz: string | null;
}

@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly baseUrl = `${environment.apiUrl}/temas`;

  constructor(private readonly http: HttpClient) {}

  // existing methods used across the app
  listarTodos(): Observable<Tema[]> {
    return this.http.get<Tema[]>(this.baseUrl);
  }

  listarPorAprendiz(aprendizId: string): Observable<Tema[]> {
    return this.http.get<Tema[]>(this.baseUrl, {
      params: { aprendizId },
    });
  }

  crear(payload: CreateTemaPayload): Observable<Tema> {
    return this.http.post<Tema>(this.baseUrl, payload);
  }

  eliminar(id: string): Observable<{ id: string; eliminado: boolean }> {
    return this.http.delete<{ id: string; eliminado: boolean }>(
      `${this.baseUrl}/${id}`,
    );
  }

  update(id: string, payload: Partial<CreateTemaPayload>) {
    return this.http.patch<Tema>(`${this.baseUrl}/${id}`, payload);
  }

  // ranking + voting
  top5(): Observable<TopTema[]> {
    return this.http.get<TopTema[]>(`${this.baseUrl}/ranking/top5`);
  }

}
