import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { ICambioClave, ICliente } from '../models/i-cliente';
import { environment } from '../../../../environments/environment';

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
}
