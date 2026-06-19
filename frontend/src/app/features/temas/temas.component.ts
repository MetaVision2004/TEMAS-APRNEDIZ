import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Aprendiz } from '../../models/aprendiz.model';
import { Categoria } from '../../models/categoria.model';
import { Tema } from '../../models/tema.model';
import { AprendizService } from '../../services/aprendiz.service';
import { CategoriaService } from '../../services/categoria.service';
import { TemaService } from '../../services/tema.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-temas',
  standalone: true,
  imports: [FormsModule, RouterLink, ConfirmDialogComponent],
  templateUrl: './temas.component.html',
  styleUrl: './temas.component.scss',
})
export class TemasComponent implements OnInit {
  temas = signal<Tema[]>([]);
  aprendices = signal<Aprendiz[]>([]);
  categorias = signal<Categoria[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);
  guardando = signal(false);
  refrescando = signal(false);

  nombreNuevo = '';
  aprendizSeleccionado = '';
  categoriaSeleccionada = '';
  busqueda = signal('');

  temaPendienteEliminar = signal<Tema | null>(null);

  temasFiltrados = computed(() => {
    const termino = this.busqueda().trim().toLowerCase();
    if (!termino) {
      return this.temas();
    }
    return this.temas().filter((t) =>
      t.nombre.toLowerCase().includes(termino),
    );
  });

  ultimoAgregado = computed(() => this.temas()[0]?.nombre ?? '—');

  constructor(
    private readonly temaService: TemaService,
    private readonly aprendizService: AprendizService,
    private readonly categoriaService: CategoriaService,
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.aprendizService.listar().subscribe({
      next: (lista) => this.aprendices.set(lista),
      error: () =>
        this.error.set(
          'No se pudo conectar con el backend. ¿Está corriendo en localhost:3000?',
        ),
    });

    this.categoriaService.listar().subscribe({
      next: (lista) => this.categorias.set(lista),
    });

    this.temaService.listarTodos().subscribe({
      next: (lista) => {
        this.temas.set(lista);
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

  crear(): void {
    const nombre = this.nombreNuevo.trim();
    if (!nombre || !this.aprendizSeleccionado) {
      return;
    }
    this.guardando.set(true);
    const payload: { nombre: string; aprendizId: string; categoriaId?: string } = {
      nombre,
      aprendizId: this.aprendizSeleccionado,
    };
    if (this.categoriaSeleccionada) {
      payload.categoriaId = this.categoriaSeleccionada;
    }
    this.temaService.crear(payload).subscribe({
      next: (nuevo) => {
        const aprendiz = this.aprendices().find(
          (a) => a.id === this.aprendizSeleccionado,
        );
        const categoria = this.categorias().find(
          (c) => c.id === this.categoriaSeleccionada,
        );
        this.temas.update((lista) => [
          { ...nuevo, aprendiz, categoria: categoria ?? null },
          ...lista,
        ]);
        this.nombreNuevo = '';
        this.categoriaSeleccionada = '';
        this.guardando.set(false);
      },
      error: () => {
        this.error.set('No se pudo crear el tema.');
        this.guardando.set(false);
      },
    });
  }

  refrescar(): void {
    this.refrescando.set(true);
    this.temaService.listarTodos().subscribe({
      next: (lista) => {
        this.temas.set(lista);
        this.refrescando.set(false);
      },
      error: () => {
        this.error.set('No se pudo refrescar la lista.');
        this.refrescando.set(false);
      },
    });
  }

  pedirEliminar(tema: Tema): void {
    this.temaPendienteEliminar.set(tema);
  }

  cancelarEliminar(): void {
    this.temaPendienteEliminar.set(null);
  }

  confirmarEliminar(): void {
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
