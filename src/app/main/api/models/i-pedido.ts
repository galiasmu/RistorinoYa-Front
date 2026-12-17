// Modelos del pedido para retirar: página de pedido, Mis reservas y modal de modificar pedido
export interface IItemPedido {
  nroPlato: number;
  cantidad: number;
  observaciones?: string | null;
}

export interface IPedidoRequest {
  nroRestaurante: number;
  nroSucursal: number;
  fechaRetiro: string;
  horaRetiro: string;
  items: IItemPedido[];
}

export interface IPedidoResponse {
  estado: string;
  motivo: string | null;
  nroPedido: number | null;
  codPedidoSucursal: string | null;
  nroRestaurante: number;
  nroSucursal: number;
  fechaRetiro: string;
  horaRetiro: string;
  importeTotal: number;
}

export interface IPedidoCliente {
  nroPedido: number;
  codPedidoSucursal: string;
  nroRestaurante: number;
  razonSocial: string;
  nomSucursal: string;
  calle: string;
  nroCalle: number;
  barrio: string;
  fechaRetiro: string;
  horaRetiro: string;
  importeTotal: number;
  codEstado: number;
  estado: string;
  items: string;
}

// Cada plato de IPedidoCliente.items (viene como JSON)
export interface IItemPedidoCliente {
  nroPlato: number;
  nomPlato: string;
  cantidad: number;
  observaciones?: string;
}
