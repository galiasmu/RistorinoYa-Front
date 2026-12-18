import { Component, Input, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import type { IRestaurante } from '../../api/models/i-restaurante';
import { IPreferenciaSucursal, ISucursal, IZona } from '../../api/models/i-sucursal';
import { IContenido } from '../../api/models/i-contenido';
import { MapaPipe } from '../../../shared/pipes/mapa-pipe';
import { PromotionCardComponent } from '../../components/promotion-card/promotion-card.component';
import { ClientesResource } from '../../api/resources/clientes-resource';
import { AuthService } from '../../../core/services/auth-service';
import { IPlato } from '../../api/models/i-plato';
import { IResena } from '../../api/models/i-resena';

// Ficha del restaurante: sucursales, promos, menú, reseñas y favorito
@Component({
  selector: 'app-restaurante-page',
  imports: [ReactiveFormsModule, RouterModule, MapaPipe, PromotionCardComponent],
  templateUrl: './restaurante-page.html'
})
export class RestaurantePage implements OnInit {
  @Input() restaurante!: IRestaurante;
  @Input() sucursales: ISucursal[] = [];
  @Input() contenidos: IContenido[] = [];
  @Input() favoritos: IRestaurante[] = [];
  @Input() menu: IPlato[] = [];
  @Input() resenas: IResena[] = [];

  filtroBarrio = new FormControl<string>('', { nonNullable: true });
  esFavorito = signal(false);

  constructor(private _clientes: ClientesResource, public auth: AuthService) { }

  ngOnInit(): void {
    this.esFavorito.set(this.favoritos.some(f => f.nroRestaurante === this.restaurante.nroRestaurante));
  }

  // Req 21: marca o desmarca el restaurante como favorito
  cambiarFavorito(): void {
    const datos = { nroRestaurante: this.restaurante.nroRestaurante };
    if (this.esFavorito()) {
      this._clientes.quitarFavorito(datos).subscribe(() => this.esFavorito.set(false));
    } else {
      this._clientes.agregarFavorito(datos).subscribe(() => this.esFavorito.set(true));
    }
  }

  // Req 22: promedio de las reseñas, con un decimal
  get promedio(): string {
    return (this.resenas.reduce((suma, r) => suma + r.puntaje, 0) / this.resenas.length).toFixed(1);
  }

  get barrios(): string[] {
    return [...new Set(this.sucursales.map(s => s.barrio))];
  }

  get sucursalesFiltradas(): ISucursal[] {
    return this.filtroBarrio.value
      ? this.sucursales.filter(s => s.barrio === this.filtroBarrio.value)
      : this.sucursales;
  }

  preferenciasDe(sucursal: ISucursal): IPreferenciaSucursal[] {
    return JSON.parse(sucursal.preferencias || '[]');
  }

  zonasDe(sucursal: ISucursal): IZona[] {
    return JSON.parse(sucursal.zonas || '[]');
  }
}
