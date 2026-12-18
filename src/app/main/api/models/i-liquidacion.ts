// Modelo de una fila de liquidación: pantalla de liquidación
export interface ILiquidacion {
  nroRestaurante: number;
  razonSocial: string;
  cantReservas: number;
  totalReservas: number;
  cantClicks: number;
  totalClicks: number;
  totalLiquidar: number;
}
