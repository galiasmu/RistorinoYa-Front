import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IResenaRequest, IResenaResponse } from '../models/i-resena';
import { environment } from '../../../../environments/environment';

// Resource de /resenas: lo usa Mis reservas para dejar una reseña
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/resenas`
})
export class ResenasResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare registrarResena: IResourceMethodObservable<IResenaRequest, IResenaResponse>;
}
