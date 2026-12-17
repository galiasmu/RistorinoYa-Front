import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { ILiquidacion } from '../models/i-liquidacion';
import { environment } from '../../../../environments/environment';

// Resource de /admin/liquidaciones: lo usa la pantalla de liquidación
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/liquidaciones`
})
export class LiquidacionesResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // RNF: liquidación mensual de fees
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getLiquidacion: IResourceMethodObservable<{anio: number, mes: number}, ILiquidacion[]>;
}
