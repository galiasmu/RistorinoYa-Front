import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { ICliente } from '../models/i-cliente';
import { environment } from '../../../../environments/environment';

// Resource de /admin/clientes: lo usa la pantalla de usuarios del admin
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/clientes`
})
export class AdminClientesResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 23
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/busqueda', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getClientes: IResourceMethodObservable<{texto: string | null, habilitado: boolean | null}, ICliente[]>;

  // Req 24
  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroCliente}', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare modificarCliente: IResourceMethodObservable<ICliente, ICliente>;
}
