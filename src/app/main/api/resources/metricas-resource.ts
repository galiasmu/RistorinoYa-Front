import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IMetricas } from '../models/i-metricas';
import { environment } from '../../../../environments/environment';

// Resource de /admin/metricas: lo usa la pantalla de métricas
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/admin/metricas`
})
export class MetricasResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  // Req 29
  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getMetricas: IResourceMethodObservable<{fechaDesde: string, fechaHasta: string}, IMetricas>;
}
