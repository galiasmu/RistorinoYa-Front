export interface ICliente {
  nroCliente: number;
  apellido: string;
  nombre: string;
  correo: string;
  telefonos: string;
  nroLocalidad: number | null;
}

export interface ICambioClave {
  claveActual: string;
  claveNueva: string;
}
