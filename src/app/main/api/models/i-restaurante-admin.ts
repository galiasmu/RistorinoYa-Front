// Modelo de un restaurante para el admin: pantallas de restaurantes y de contenidos del admin
export interface IRestauranteAdmin {
  nroRestaurante: number;
  razonSocial: string;
  cuit: string;
  descripcion: string | null;
  habilitado: boolean;
  cantSucursales: number;
  tipoServicio: string;
  urlServicio: string;
  token: string | null;
  username: string | null;
  password: string | null;
  namespace: string | null;
  serviceName: string | null;
  portName: string | null;
}
