import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IItemPedido, IPedidoCliente, IPedidoRequest, IPedidoResponse } from '../models/i-pedido';
import { environment } from '../../../../environments/environment';

// Resource de /pedidos: lo usan la página de pedido y Mis reservas
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/pedidos`
})
export class PedidosResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare confirmarPedido: IResourceMethodObservable<IPedidoRequest, IPedidoResponse>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/cliente', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare getPedidos: IResourceMethodObservable<{codEstado: number | null, fechaDesde: string | null, fechaHasta: string | null}, IPedidoCliente[]>;

  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroPedido}/cancelacion', responseBodyType: ResourceResponseBodyType.Json })
  declare cancelarPedido: IResourceMethodObservable<{nroPedido: number}, IPedidoResponse>;

  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/{!nroPedido}', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare modificarPedido: IResourceMethodObservable<{nroPedido: number, fechaRetiro: string, horaRetiro: string, items: IItemPedido[]}, IPedidoResponse>;
}
