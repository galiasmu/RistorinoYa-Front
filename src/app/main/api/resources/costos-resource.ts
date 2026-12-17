import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { ICosto } from '../models/i-costo';
import { environment } from '../../../../environments/environment';

// Resource de /admin/costos: lo usa la pantalla de configuración del admin
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/costos`
})
export class CostosResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 31
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '', responseBodyType: ResourceResponseBodyType.Json })
  declare getCostos: IResourceMethodObservable<void, ICosto[]>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON })
  declare insCosto: IResourceMethodObservable<{tipoCosto: string, fechaIniVigencia: string, monto: number}, void>;
}
