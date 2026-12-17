import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IReservaCliente, IReservaRequest, IReservaResponse } from '../models/i-reserva';
import { environment } from '../../../../environments/environment';

// Resource de /reservas: lo usan la página de reserva y Mis reservas
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/reservas`
})
export class ReservasResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare confirmarReserva: IResourceMethodObservable<IReservaRequest, IReservaResponse>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/cliente', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getReservas: IResourceMethodObservable<{codEstado: number | null, fechaDesde: string | null, fechaHasta: string | null}, IReservaCliente[]>;

    @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroReserva}/cancelacion', responseBodyType: ResourceResponseBodyType.Json })
    declare cancelarReserva: IResourceMethodObservable<{nroReserva: number}, IReservaResponse>;

    @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroReserva}/modificacion', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
    declare modificarReserva: IResourceMethodObservable<{nroReserva: number, fecha: string, hora: string, cantAdultos: number, cantMenores: number}, IReservaResponse>;
}
