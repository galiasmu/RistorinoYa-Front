import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IRestaurante } from '../models/i-restaurante';
import { ISucursal } from '../models/i-sucursal';
import { IDisponibilidad } from '../models/i-disponibilidad';
import { environment } from '../../../../environments/environment';
import { IPlato } from '../models/i-plato';
import { IResena } from '../models/i-resena';

// Resource de /restaurantes: lista, ficha, sucursales, menú, reseñas y disponibilidad
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/restaurantes`
})
export class RestaurantesResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '', responseBodyType: ResourceResponseBodyType.Json })
  declare getRestaurantes: IResourceMethodObservable<void, IRestaurante[]>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/{!nroRestaurante}', responseBodyType: ResourceResponseBodyType.Json })
  declare getRestaurante: IResourceMethodObservable<{nroRestaurante: number}, IRestaurante>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/{!nroRestaurante}/sucursales', responseBodyType: ResourceResponseBodyType.Json })
  declare getSucursales: IResourceMethodObservable<{nroRestaurante: number}, ISucursal[]>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/{!nroRestaurante}/menu', responseBodyType: ResourceResponseBodyType.Json })
  declare getMenu: IResourceMethodObservable<{nroRestaurante: number}, IPlato[]>;

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/{!nroRestaurante}/resenas', responseBodyType: ResourceResponseBodyType.Json })
  declare getResenas: IResourceMethodObservable<{nroRestaurante: number}, IResena[]>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/{!nroRestaurante}/sucursales/{!nroSucursal}/disponibilidad', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getDisponibilidad: IResourceMethodObservable<{nroRestaurante: number, nroSucursal: number, fecha: string, cantAdultos: number, cantMenores: number}, IDisponibilidad[]>;


}
