import { Component, Input, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IRecomendacion } from '../../api/models/i-recomendacion';
import { ClientesResource } from '../../api/resources/clientes-resource';

// Req 13: restaurantes que la IA le recomienda al cliente según las preferencias de su perfil
@Component({
  selector: 'app-recomendaciones-page',
  imports: [RouterModule],
  templateUrl: './recomendaciones-page.html'
})
export class RecomendacionesPage implements OnInit {
  @Input() recomendaciones: IRecomendacion[] = [];

  lista = signal<IRecomendacion[]>([]);
  generando = signal(false);
  error = signal<string | null>(null);

  constructor(private _resource: ClientesResource) { }

  ngOnInit(): void {
    this.lista.set(this.recomendaciones);
  }

  // Req 36: la IA tarda unos segundos; mientras, el botón queda deshabilitado
  generar(): void {
    this.generando.set(true);
    this.error.set(null);
    this._resource.generarRecomendaciones().subscribe({
      next: (recomendaciones) => {
        this.lista.set(recomendaciones);
        this.generando.set(false);
      },
      error: () => {
        this.error.set($localize`No pudimos generar las recomendaciones. Probá de nuevo en un rato.`);
        this.generando.set(false);
      }
    });
  }
}
