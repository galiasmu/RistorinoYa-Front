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
import { favoritosResolver } from './main/resolvers/favoritos-resolver';
import { recomendacionesResolver } from './main/resolvers/recomendaciones-resolver';
import { adminGuard } from './main/guards/admin-guard';
import { AdminClientesResource } from './main/api/resources/admin-clientes-resource';
import { AdminRestaurantesResource } from './main/api/resources/admin-restaurantes-resource';
import { MetricasResource } from './main/api/resources/metricas-resource';
import { ReglasResource } from './main/api/resources/reglas-resource';
import { CostosResource } from './main/api/resources/costos-resource';
import { AdminContenidosResource } from './main/api/resources/admin-contenidos-resource';
import { LiquidacionesResource } from './main/api/resources/liquidaciones-resource';
import { restaurantesAdminResolver } from './main/resolvers/restaurantes-admin-resolver';
import { reglasResolver } from './main/resolvers/reglas-resolver';
import { costosResolver } from './main/resolvers/costos-resolver';
import { menuResolver } from './main/resolvers/menu-resolver';
import { resenasResolver } from './main/resolvers/resenas-resolver';
import { PedidosResource } from './main/api/resources/pedidos-resource';
import { ResenasResource } from './main/api/resources/resenas-resource';

// Rutas del front: qué página abre cada URL, con sus resolvers, guards y resources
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
    path: 'recuperar-clave',
    loadComponent: () => import('./main/pages/recuperar-clave-page/recuperar-clave-page').then(m => m.RecuperarClavePage),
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
    resolve: { restaurante: restauranteResolver, sucursales: sucursalesResolver, contenidos: contenidosRestauranteResolver, favoritos: favoritosResolver, menu: menuResolver, resenas: resenasResolver },
    providers: [RestaurantesResource, ContenidosResource, ClientesResource]
  },
  // Req 14: la grilla se ve sin sesión; el login se pide recién al confirmar (Req 15)
  {
    path: 'reservar/:nroRestaurante/:nroSucursal',
    loadComponent: () => import('./main/pages/reserva-page/reserva-page').then(m => m.ReservaPage),
    resolve: { sucursales: sucursalesResolver },
    providers: [RestaurantesResource, ReservasResource]
  },
  // Req 19: el menú se ve sin sesión; el login se pide al confirmar el pedido
  {
    path: 'pedir/:nroRestaurante/:nroSucursal',
    loadComponent: () => import('./main/pages/pedido-page/pedido-page').then(m => m.PedidoPage),
    resolve: { sucursales: sucursalesResolver, menu: menuResolver },
    providers: [RestaurantesResource, PedidosResource]
  },
  {
    path: 'mis-reservas',
    loadComponent: () => import('./main/pages/mis-reservas-page/mis-reservas-page').then(m => m.MisReservasPage),
    canActivate: [authGuard],
    resolve: { estados: estadosReservasResolver },
    providers: [ReservasResource, CatalogoResource, PedidosResource, ResenasResource, RestaurantesResource]
  },
  // Req 13: recomendaciones de la IA para el cliente logueado
  {
    path: 'recomendaciones',
    loadComponent: () => import('./main/pages/recomendaciones-page/recomendaciones-page').then(m => m.RecomendacionesPage),
    canActivate: [authGuard],
    resolve: { recomendaciones: recomendacionesResolver },
    providers: [ClientesResource]
  },
  {
    path: 'perfil',
    loadComponent: () => import('./main/pages/perfil-page/perfil-page').then(m => m.PerfilPage),
    canActivate: [authGuard],
    resolve: { cliente: perfilResolver, localidades: localidadesResolver, preferencias: preferenciasResolver, misPreferencias: preferenciasClienteResolver, favoritos: favoritosResolver },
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
  // Administración (Req 23 a 33): solo con rol ADMIN
  {
    path: 'admin/usuarios',
    loadComponent: () => import('./main/pages/admin-usuarios-page/admin-usuarios-page').then(m => m.AdminUsuariosPage),
    canActivate: [adminGuard],
    providers: [AdminClientesResource]
  },
  {
    path: 'admin/restaurantes',
    loadComponent: () => import('./main/pages/admin-restaurantes-page/admin-restaurantes-page').then(m => m.AdminRestaurantesPage),
    canActivate: [adminGuard],
    resolve: { restaurantes: restaurantesAdminResolver },
    providers: [AdminRestaurantesResource]
  },
  {
    path: 'admin/metricas',
    loadComponent: () => import('./main/pages/admin-metricas-page/admin-metricas-page').then(m => m.AdminMetricasPage),
    canActivate: [adminGuard],
    providers: [MetricasResource]
  },
  {
    path: 'admin/configuracion',
    loadComponent: () => import('./main/pages/admin-configuracion-page/admin-configuracion-page').then(m => m.AdminConfiguracionPage),
    canActivate: [adminGuard],
    resolve: { reglas: reglasResolver, costos: costosResolver },
    providers: [ReglasResource, CostosResource]
  },
  {
    path: 'admin/contenidos',
    loadComponent: () => import('./main/pages/admin-contenidos-page/admin-contenidos-page').then(m => m.AdminContenidosPage),
    canActivate: [adminGuard],
    resolve: { restaurantes: restaurantesAdminResolver },
    providers: [AdminContenidosResource, AdminRestaurantesResource]
  },
  {
    path: 'admin/liquidacion',
    loadComponent: () => import('./main/pages/admin-liquidacion-page/admin-liquidacion-page').then(m => m.AdminLiquidacionPage),
    canActivate: [adminGuard],
    providers: [LiquidacionesResource]
  },
  { path: '**', redirectTo: '', pathMatch: 'full' }

  
  


];
