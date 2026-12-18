import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IValorPreferencia } from '../models/i-valor-preferencia';
import { ILocalidad } from '../models/i-localidad';
import { IBarrio } from '../models/i-barrio';
import { IEstadoReserva } from '../models/i-estado-reserva';
import { environment } from '../../../../environments/environment';

// Resource de /catalogo: lo usan los resolvers de preferencias, localidades, barrios y estados
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/catalogo`
})
export class CatalogoResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/preferencias', responseBodyType: ResourceResponseBodyType.Json })
  declare getPreferencias: IResourceMethodObservable<void, IValorPreferencia[]>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/localidades', responseBodyType: ResourceResponseBodyType.Json })
  declare getLocalidades: IResourceMethodObservable<void, ILocalidad[]>;

  // Req 9
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/barrios', responseBodyType: ResourceResponseBodyType.Json })
  declare getBarrios: IResourceMethodObservable<void, IBarrio[]>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/estados-reservas', responseBodyType: ResourceResponseBodyType.Json })
  declare getEstadosReservas: IResourceMethodObservable<void, IEstadoReserva[]>;
}
