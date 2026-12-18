// Modelos de las métricas: pantalla de métricas del admin
export interface IMetricaRestaurante {
  nroRestaurante: number;
  razonSocial: string;
  cantReservas: number;
  cantCanceladas: number;
  cantComensales: number;
  cantClicks: number;
  cantFavoritos: number;
  tiempoRespuesta: number | null;
  estadoServicio: string;
}

export interface IMetricas {
  cantClientes: number;
  cantReservas: number;
  cantCanceladas: number;
  cantClicks: number;
  cantFavoritos: number;
  restaurantes: IMetricaRestaurante[];
}
