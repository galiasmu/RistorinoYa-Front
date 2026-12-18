import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IRestauranteAdmin } from '../models/i-restaurante-admin';
import { environment } from '../../../../environments/environment';

// Resource de /admin/restaurantes: lo usan las pantallas de restaurantes y de contenidos del admin
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/restaurantes`
})
export class AdminRestaurantesResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 25
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '', responseBodyType: ResourceResponseBodyType.Json })
  declare getRestaurantes: IResourceMethodObservable<void, IRestauranteAdmin[]>;

  // Req 26
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare insRestaurante: IResourceMethodObservable<IRestauranteAdmin, IRestauranteAdmin>;

  // Req 27
  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroRestaurante}', requestBodyType: ResourceRequestBodyType.JSON })
  declare modificarRestaurante: IResourceMethodObservable<IRestauranteAdmin, void>;

  // Req 28
  @ResourceAction({ method: ResourceRequestMethod.Delete, path: '/{!nroRestaurante}' })
  declare bajaRestaurante: IResourceMethodObservable<{nroRestaurante: number}, void>;

  // Sincronización a mano con el restaurante (AdminTaskResource)
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/{!nroRestaurante}/actualizar-restaurante', responseBodyType: ResourceResponseBodyType.Text })
  declare actualizarRestaurante: IResourceMethodObservable<{nroRestaurante: number}, string>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/{!nroRestaurante}/actualizar-contenidos', responseBodyType: ResourceResponseBodyType.Text })
  declare actualizarContenidos: IResourceMethodObservable<{nroRestaurante: number}, string>;

  // Req 34: genera ahora los textos con la IA (lo mismo que el batch diario)
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/generar-contenidos', responseBodyType: ResourceResponseBodyType.Text })
  declare generarContenidos: IResourceMethodObservable<void, string>;
}
