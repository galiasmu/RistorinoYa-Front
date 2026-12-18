import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { ICambioClave, ICliente } from '../models/i-cliente';
import { environment } from '../../../../environments/environment';
import { IPreferenciaCliente } from '../models/i-registro';
import { IRestaurante } from '../models/i-restaurante';
import { IRecomendacion } from '../models/i-recomendacion';

// Resource de /clientes/me: perfil, clave, preferencias y favoritos (Mi perfil y ficha)
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/clientes`
})
export class ClientesResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 6
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/me', responseBodyType: ResourceResponseBodyType.Json })
  declare getPerfil: IResourceMethodObservable<void, ICliente>;

  // Req 7
  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/me', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare modificarPerfil: IResourceMethodObservable<ICliente, ICliente>;

  //Cambiar Clave
  @ResourceAction({method: ResourceRequestMethod.Put, path: '/me/clave', requestBodyType: ResourceRequestBodyType.JSON})
  declare modificarClave: IResourceMethodObservable<ICambioClave, void>


  //ver y modificar preferencias de clientes

  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/me/preferencias', responseBodyType: ResourceResponseBodyType.Json })
  declare getPreferencias: IResourceMethodObservable<void, IPreferenciaCliente[]>;

   @ResourceAction({method: ResourceRequestMethod.Put, path: '/me/preferencias', requestBodyType: ResourceRequestBodyType.JSON})
  declare modificarPreferencias: IResourceMethodObservable<IPreferenciaCliente[], void>

  // Req 21: restaurantes favoritos
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/me/favoritos', responseBodyType: ResourceResponseBodyType.Json })
  declare getFavoritos: IResourceMethodObservable<void, IRestaurante[]>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/me/favoritos/{!nroRestaurante}' })
  declare agregarFavorito: IResourceMethodObservable<{nroRestaurante: number}, void>;

  @ResourceAction({ method: ResourceRequestMethod.Delete, path: '/me/favoritos/{!nroRestaurante}' })
  declare quitarFavorito: IResourceMethodObservable<{nroRestaurante: number}, void>;

  // Req 13 y 36: recomendaciones de la IA (GET trae las guardadas, POST le pide nuevas a la IA)
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '/me/recomendaciones', responseBodyType: ResourceResponseBodyType.Json })
  declare getRecomendaciones: IResourceMethodObservable<void, IRecomendacion[]>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/me/recomendaciones', responseBodyType: ResourceResponseBodyType.Json })
  declare generarRecomendaciones: IResourceMethodObservable<void, IRecomendacion[]>;
}
