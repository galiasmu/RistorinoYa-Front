import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IResultadoBusqueda } from '../../api/models/i-resultado-busqueda';

// Página /buscar: muestra lo que encontró busquedaResolver con el texto del buscador
@Component({
  selector: 'app-busqueda-page',
  imports: [RouterModule],
  templateUrl: './busqueda-page.html'
})
export class BusquedaPage {
  @Input() texto = '';
  @Input() resultados: IResultadoBusqueda[] = [];

  ejemplos = [$localize`pizza en General Paz`, $localize`sushi en Nueva Córdoba`, $localize`hamburguesas`];
}
