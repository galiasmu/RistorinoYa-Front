import { Routes } from '@angular/router';
import { PromotionDetailComponent } from './main/pages/promotion-detail/promotion-detail.component';
import { ContenidosResource } from './main/api/resources/contenidos-resource';
import { AuthResource } from './main/api/resources/auth-resource';
import { CatalogoResource } from './main/api/resources/catalogo-resource';
import { RestaurantesResource } from './main/api/resources/restaurantes-resource';
import { ReservasResource } from './main/api/resources/reservas-resource';
import { promotionResolver } from './main/resolvers/promotion.resolver';
import { preferenciasResolver } from './main/resolvers/preferencias-resolver';
import { localidadesResolver } from './main/resolvers/localidades-resolver';
import { restaurantesResolver } from './main/resolvers/restaurantes-resolver';
import { restauranteResolver } from './main/resolvers/restaurante-resolver';
import { sucursalesResolver } from './main/resolvers/sucursales-resolver';
import { contenidosRestauranteResolver } from './main/resolvers/contenidos-restaurante-resolver';
import { estadosReservasResolver } from './main/resolvers/estados-reservas-resolver';
import { authGuard } from './main/guards/auth-guard';
import { BusquedaResource } from './main/api/resources/busqueda-resource';
import { busquedaResolver } from './main/resolvers/busqueda-resolver';
import { ClientesResource } from './main/api/resources/clientes-resource';
import { perfilResolver } from './main/resolvers/perfil-resolver';
import { preferenciasClienteResolver } from './main/resolvers/preferencias-clientes-resolver';
import { barriosResolver } from './main/resolvers/barrios-resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./main/components/home/home.component').then(m => m.HomeComponent),
    providers: [ContenidosResource]
  },
  {
    path: 'promotion/:nroRestaurante/:nroIdioma/:nroContenido',
    component: PromotionDetailComponent,
    resolve: { promotion: promotionResolver },
    providers: [ContenidosResource]
  },
  {
    path: 'login',
    loadComponent: () => import('./main/pages/login-page/login-page').then(m => m.LoginPage),
    providers: [AuthResource]
  },
  {
    path: 'registro',
    loadComponent: () => import('./main/pages/registro-page/registro-page').then(m => m.RegistroPage),
    resolve: { preferencias: preferenciasResolver, localidades: localidadesResolver },
    providers: [AuthResource, CatalogoResource]
  },
  {
    path: 'restaurantes',
    loadComponent: () => import('./main/pages/restaurantes-page/restaurantes-page').then(m => m.RestaurantesPage),
    resolve: { restaurantes: restaurantesResolver },
    providers: [RestaurantesResource]
  },
  {
    path: 'restaurantes/:nroRestaurante',
    loadComponent: () => import('./main/pages/restaurante-page/restaurante-page').then(m => m.RestaurantePage),
    resolve: { restaurante: restauranteResolver, sucursales: sucursalesResolver, contenidos: contenidosRestauranteResolver },
    providers: [RestaurantesResource, ContenidosResource]
  },
  {
    path: 'reservar/:nroRestaurante/:nroSucursal',
    loadComponent: () => import('./main/pages/reserva-page/reserva-page').then(m => m.ReservaPage),
    canActivate: [authGuard],
    resolve: { sucursales: sucursalesResolver },
    providers: [RestaurantesResource, ReservasResource]
  },
  {
    path: 'mis-reservas',
    loadComponent: () => import('./main/pages/mis-reservas-page/mis-reservas-page').then(m => m.MisReservasPage),
    canActivate: [authGuard],
    resolve: { estados: estadosReservasResolver },
    providers: [ReservasResource, CatalogoResource]
  },
  {
    path: 'perfil',
    loadComponent: () => import('./main/pages/perfil-page/perfil-page').then(m => m.PerfilPage),
    canActivate: [authGuard],
    resolve: { cliente: perfilResolver, localidades: localidadesResolver, preferencias: preferenciasResolver, misPreferencias: preferenciasClienteResolver},
    providers: [ClientesResource, CatalogoResource]
    
  },
    {
    path: 'buscar',
    loadComponent: () => import('./main/pages/busqueda-page/busqueda-page').then(m => m.BusquedaPage),
    resolve: { resultados: busquedaResolver },
    runGuardsAndResolvers: 'paramsOrQueryParamsChange',
    providers: [BusquedaResource]
  },
  {
    path: 'filtros',
    loadComponent: () => import('./main/pages/filtros-page/filtros-page').then(m => m.FiltrosPage),
    resolve: { preferencias: preferenciasResolver, barrios: barriosResolver },
    providers: [CatalogoResource, BusquedaResource]
  },
  { path: '**', redirectTo: '', pathMatch: 'full' }

  
  


];
