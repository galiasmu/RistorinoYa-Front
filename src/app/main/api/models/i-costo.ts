// Modelo de una tasa (fee): pantalla de configuración del admin
export interface ICosto {
  tipoCosto: string;
  fechaIniVigencia: string;
  fechaFinVigencia: string | null;
  monto: number;
}
