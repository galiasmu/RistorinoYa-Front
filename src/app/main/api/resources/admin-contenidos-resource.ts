import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IContenidoAdmin } from '../models/i-contenido-admin';
import { environment } from '../../../../environments/environment';

// Resource de /admin/contenidos: lo usa la pantalla de contenidos del admin
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/contenidos`
})
export class AdminContenidosResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 32
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/busqueda', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getContenidos: IResourceMethodObservable<{nroRestaurante: number | null, codIdioma: string | null, soloVigentes: boolean}, IContenidoAdmin[]>;

  // Req 33
  @ResourceAction({ method: ResourceRequestMethod.Delete, path: '/{!nroRestaurante}/{!nroContenido}' })
  declare eliminarContenido: IResourceMethodObservable<{nroRestaurante: number, nroContenido: number}, void>;
}
