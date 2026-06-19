import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TemaService, TopTema } from '../../services/tema.service';

const PRESET_COLORS = [
  '#6366f1', // indigo
  '#3fd6a0', // teal
  '#e8b339', // amber
  '#e0584c', // red
  '#60a5fa', // blue
  '#a78bfa', // violet
  '#f472b6', // pink
  '#34d399', // emerald
];

@Component({
  selector: 'app-right-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './right-panel.component.html',
  styleUrl: './right-panel.component.scss',
})
export class RightPanelComponent implements OnInit {
  temasTop = signal<TopTema[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);

  constructor(private readonly temaService: TemaService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.temaService.top5().subscribe({
      next: (data) => {
        this.temasTop.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('Error al cargar ranking.');
        this.cargando.set(false);
      },
    });
  }

}
