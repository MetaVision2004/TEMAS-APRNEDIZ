import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Aprendiz } from '../../models/aprendiz.model';
import { Tema } from '../../models/tema.model';
import { AprendizService } from '../../services/aprendiz.service';
import { TemaService } from '../../services/tema.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-aprendiz-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ConfirmDialogComponent],
  templateUrl: './aprendiz-detail.component.html',
  styleUrl: './aprendiz-detail.component.scss',
})
export class AprendizDetailComponent implements OnInit {
  aprendiz = signal<Aprendiz | null>(null);
  temas = signal<Tema[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);
  guardando = signal(false);
  nombreNuevoTema = '';

  temaPendienteEliminar = signal<Tema | null>(null);

  private aprendizId = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly aprendizService: AprendizService,
    private readonly temaService: TemaService,
  ) {}

  ngOnInit(): void {
    this.aprendizId = this.route.snapshot.paramMap.get('id') ?? '';
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.aprendizService.obtener(this.aprendizId).subscribe({
      next: (data) => {
        this.aprendiz.set(data);
        this.temas.set(data.temas ?? []);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar este aprendiz.');
        this.cargando.set(false);
      },
    });
  }

  agregarTema(): void {
    const nombre = this.nombreNuevoTema.trim();
    if (!nombre) {
      return;
    }
    this.guardando.set(true);
    this.temaService.crear({ nombre, aprendizId: this.aprendizId }).subscribe({
      next: (nuevo) => {
        this.temas.update((lista) => [nuevo, ...lista]);
        this.nombreNuevoTema = '';
        this.guardando.set(false);
      },
      error: () => {
        this.error.set('No se pudo crear el tema.');
        this.guardando.set(false);
      },
    });
  }

  pedirEliminarTema(tema: Tema): void {
    this.temaPendienteEliminar.set(tema);
  }

  cancelarEliminarTema(): void {
    this.temaPendienteEliminar.set(null);
  }

  confirmarEliminarTema(): void {
    const tema = this.temaPendienteEliminar();
    if (!tema) {
      return;
    }
    this.temaService.eliminar(tema.id).subscribe({
      next: () => {
        this.temas.update((lista) => lista.filter((t) => t.id !== tema.id));
        this.temaPendienteEliminar.set(null);
      },
      error: () => {
        this.error.set('No se pudo eliminar el tema.');
        this.temaPendienteEliminar.set(null);
      },
    });
  }
}
