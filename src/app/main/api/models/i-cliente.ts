// Modelos del cliente: perfil, usuarios del admin, cambio y recuperación de clave
export interface ICliente {
  nroCliente: number;
  apellido: string;
  nombre: string;
  correo: string;
  telefonos: string;
  nroLocalidad: number | null;
  habilitado?: boolean;
  rol?: string;
}

export interface ICambioClave {
  claveActual: string;
  claveNueva: string;
}

export interface IRecuperarClave {
  correo: string;
  telefonos: string;
  claveNueva: string;
  confirmacionClave: string;
}
