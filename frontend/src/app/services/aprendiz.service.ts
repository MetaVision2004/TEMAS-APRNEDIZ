import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Aprendiz, CreateAprendizPayload } from '../models/aprendiz.model';

@Injectable({ providedIn: 'root' })
export class AprendizService {
  private readonly baseUrl = `${environment.apiUrl}/aprendices`;

  constructor(private readonly http: HttpClient) {}

  listar(): Observable<Aprendiz[]> {
    return this.http.get<Aprendiz[]>(this.baseUrl);
  }

  obtener(id: string): Observable<Aprendiz> {
    return this.http.get<Aprendiz>(`${this.baseUrl}/${id}`);
  }

  crear(payload: CreateAprendizPayload): Observable<Aprendiz> {
    return this.http.post<Aprendiz>(this.baseUrl, payload);
  }

  eliminar(id: string): Observable<{ id: string; eliminado: boolean }> {
    return this.http.delete<{ id: string; eliminado: boolean }>(
      `${this.baseUrl}/${id}`,
    );
  }
}
