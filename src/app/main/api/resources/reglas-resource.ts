import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IRegla } from '../models/i-regla';
import { environment } from '../../../../environments/environment';

// Resource de /admin/reglas: lo usa la pantalla de configuración del admin
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/reglas`
})
export class ReglasResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 30
  @ResourceAction({ method: ResourceRequestMethod.Get, path: '', responseBodyType: ResourceResponseBodyType.Json })
  declare getReglas: IResourceMethodObservable<void, IRegla[]>;

  @ResourceAction({ method: ResourceRequestMethod.Put, path: '', requestBodyType: ResourceRequestBodyType.JSON })
  declare modificarReglas: IResourceMethodObservable<IRegla[], void>;
}
