import { Component, Input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AdminContenidosResource } from '../../api/resources/admin-contenidos-resource';
import { AdminRestaurantesResource } from '../../api/resources/admin-restaurantes-resource';
import type { IContenidoAdmin } from '../../api/models/i-contenido-admin';
import type { IRestauranteAdmin } from '../../api/models/i-restaurante-admin';
import { ModalConfirmar } from '../../components/modal-confirmar/modal-confirmar';

// Req 32 y 33: promociones que generó la IA, con opción de borrarlas
@Component({
  selector: 'app-admin-contenidos-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-contenidos-page.html'
})
export class AdminContenidosPage implements OnInit {
  @Input() restaurantes: IRestauranteAdmin[] = [];

  contenidos = signal<IContenidoAdmin[]>([]);
  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  filtroForm = new FormGroup({
    nroRestaurante: new FormControl<number | null>(null),
    codIdioma: new FormControl<string | null>(null),
    soloVigentes: new FormControl<boolean>(true, { nonNullable: true })
  });

  constructor(private _resource: AdminContenidosResource, private _restaurantes: AdminRestaurantesResource, private _dialog: MatDialog) { }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    this._resource.getContenidos(this.filtroForm.getRawValue())
      .subscribe((contenidos: IContenidoAdmin[]) => this.contenidos.set(contenidos));
  }

  // Borra el texto de la IA en los dos idiomas; la promo sigue con su texto original
  confirmarEliminar(contenido: IContenidoAdmin): void {
    this._dialog.open(ModalConfirmar, { data: $localize`¿Borrar el texto que generó la IA para esta promoción (en los dos idiomas)?`, width: '380px', autoFocus: false })
      .afterClosed().subscribe((acepto: boolean) => {
        if (acepto) {
          this._resource.eliminarContenido({ nroRestaurante: contenido.nroRestaurante, nroContenido: contenido.nroContenido })
            .subscribe(() => this.buscar());
        }
      });
  }

  // Lo mismo que hace el batch diario, pero ahora
  generar(): void {
    this.mensaje.set(null);
    this.error.set(null);
    this._restaurantes.generarContenidos().subscribe({
      next: () => {
        this.mensaje.set($localize`La IA generó los textos que faltaban.`);
        this.buscar();
      },
      error: () => this.error.set($localize`No se pudo usar la IA. ¿Está levantado Ollama?`)
    });
  }
}
