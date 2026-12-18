// Modelo de la sesión: token y datos del cliente que se guardan al hacer login
export interface ISesion {
  token: string;
  nroCliente: number;
  apellido: string;
  nombre: string;
  correo: string;
  rol: string;
}
