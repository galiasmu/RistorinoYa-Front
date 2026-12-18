import { Injectable } from '@angular/core';
import { Resource, ResourceAction, ResourceHandler, ResourceParams, ResourceRequestBodyType, ResourceRequestMethod, ResourceResponseBodyType } from '@ngx-resource/core';
import type { IResourceMethodObservable } from '@ngx-resource/core';
import { IRegistro, IRegistroResponse } from '../models/i-registro';
import { ISesion } from '../../../core/models/i-sesion';
import { IRecuperarClave } from '../models/i-cliente';
import { environment } from '../../../../environments/environment';

// Resource de /auth: login, registro, recuperar clave y logout (menú lateral)
@Injectable()
@ResourceParams({
  pathPrefix: `${environment.apiUrl}/auth`
})
export class AuthResource extends Resource {

  constructor(handler: ResourceHandler) {
    super(handler);
  }

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/registro', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare registrar: IResourceMethodObservable<IRegistro, IRegistroResponse>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/login', requestBodyType: ResourceRequestBodyType.JSON, responseBodyType: ResourceResponseBodyType.Json })
  declare login: IResourceMethodObservable<{correo: string, clave: string}, ISesion>;

  // Req 3
  @ResourceAction({ method: ResourceRequestMethod.Put, path: '/recuperar-clave', requestBodyType: ResourceRequestBodyType.JSON })
  declare recuperarClave: IResourceMethodObservable<IRecuperarClave, void>;

  @ResourceAction({ method: ResourceRequestMethod.Post, path: '/logout' })
  declare logout: IResourceMethodObservable<void, void>;
}
