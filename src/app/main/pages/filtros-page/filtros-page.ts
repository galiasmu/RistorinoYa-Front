import { Component, Input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BusquedaResource } from '../../api/resources/busqueda-resource';
import { IValorPreferencia } from '../../api/models/i-valor-preferencia';
import { IPreferenciaCliente } from '../../api/models/i-registro';
import { IBarrio } from '../../api/models/i-barrio';
import { IResultadoBusqueda } from '../../api/models/i-resultado-busqueda';

// Página /filtros: búsqueda por preferencias y barrio
@Component({
  selector: 'app-filtros-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './filtros-page.html'
})
export class FiltrosPage {
  @Input() preferencias: IValorPreferencia[] = [];
  @Input() barrios: IBarrio[] = [];

  filtrosForm = new FormGroup({
    barrio: new FormControl<string | null>(null)
  });

  seleccionadas: IPreferenciaCliente[] = [];
  // null: todavía no buscó
  resultados = signal<IResultadoBusqueda[] | null>(null);
  error = signal<string | null>(null);

  constructor(private _resource: BusquedaResource) { }

  get categorias(): string[] {
    return [...new Set(this.preferencias.map(p => p.categoria))];
  }

  valoresDe(categoria: string): IValorPreferencia[] {
    return this.preferencias.filter(p => p.categoria === categoria);
  }

  cambiarPreferencia(valor: IValorPreferencia, event: Event): void {
    if ((event.target as HTMLInputElement).checked) {
      this.seleccionadas.push({ codCategoria: valor.codCategoria, nroValorDominio: valor.nroValorDominio });
    }
    else {
      this.seleccionadas = this.seleccionadas.filter(p => p.nroValorDominio !== valor.nroValorDominio || p.codCategoria !== valor.codCategoria);
    }
  }

  buscar(): void {
    this.error.set(null);
    this._resource.buscarFiltros({ valoresDominio: this.seleccionadas, barrio: this.filtrosForm.getRawValue().barrio }).subscribe({
      next: (resultados: IResultadoBusqueda[]) => this.resultados.set(resultados),
      error: () => this.error.set($localize`No se pudo hacer la búsqueda.`)
    });
  }
}
