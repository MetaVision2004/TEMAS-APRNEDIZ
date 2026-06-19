import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Aprendiz } from '../../models/aprendiz.model';
import { AprendizService } from '../../services/aprendiz.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-aprendices-list',
  standalone: true,
  imports: [FormsModule, RouterLink, ConfirmDialogComponent],
  templateUrl: './aprendices-list.component.html',
  styleUrl: './aprendices-list.component.scss',
})
export class AprendicesListComponent implements OnInit {
  aprendices = signal<Aprendiz[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);
  guardando = signal(false);
  refrescando = signal(false);
  nombreNuevo = '';
  busqueda = signal('');

  aprendizPendienteEliminar = signal<Aprendiz | null>(null);

  aprendicesFiltrados = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    if (!termino) {
      return this.aprendices();
    }
    return this.aprendices().filter((a) =>
      a.nombre.toLowerCase().includes(termino),
    );
  });

  totalTemas = computed(() =>
    this.aprendices().reduce((acc, a) => acc + (a.temas?.length ?? 0), 0),
  );

  constructor(private readonly aprendizService: AprendizService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.aprendizService.listar().subscribe({
      next: (data) => {
        this.aprendices.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(
          'No se pudo conectar con el backend. ¿Está corriendo en localhost:3000?',
        );
        this.cargando.set(false);
      },
    });
  }

  refrescar(): void {
    this.refrescando.set(true);
    this.aprendizService.listar().subscribe({
      next: (data) => {
        this.aprendices.set(data);
        this.refrescando.set(false);
      },
      error: () => {
        this.error.set('No se pudo refrescar la lista.');
        this.refrescando.set(false);
      },
    });
  }

  crear(): void {
    const nombre = this.nombreNuevo.trim();
    if (!nombre) {
      return;
    }
    this.guardando.set(true);
    this.aprendizService.crear({ nombre }).subscribe({
      next: (nuevo) => {
        this.aprendices.update((lista) => [
          { ...nuevo, temas: [] },
          ...lista,
        ]);
        this.nombreNuevo = '';
        this.guardando.set(false);
      },
      error: () => {
        this.error.set('No se pudo crear el aprendiz.');
        this.guardando.set(false);
      },
    });
  }

  pedirEliminar(aprendiz: Aprendiz, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.aprendizPendienteEliminar.set(aprendiz);
  }

  cancelarEliminar(): void {
    this.aprendizPendienteEliminar.set(null);
  }

  confirmarEliminar(): void {
    const aprendiz = this.aprendizPendienteEliminar();
    if (!aprendiz) {
      return;
    }
    this.aprendizService.eliminar(aprendiz.id).subscribe({
      next: () => {
        this.aprendices.update((lista) =>
          lista.filter((a) => a.id !== aprendiz.id),
        );
        this.aprendizPendienteEliminar.set(null);
      },
      error: () => {
        this.error.set('No se pudo eliminar el aprendiz.');
        this.aprendizPendienteEliminar.set(null);
      },
    });
  }
}
