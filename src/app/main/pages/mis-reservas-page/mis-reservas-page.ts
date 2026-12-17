import { Component, Input, OnInit, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReservasResource } from '../../api/resources/reservas-resource';
import { PedidosResource } from '../../api/resources/pedidos-resource';
import { ResenasResource } from '../../api/resources/resenas-resource';
import { RestaurantesResource } from '../../api/resources/restaurantes-resource';
import { IReservaCliente } from '../../api/models/i-reserva';
import { IItemPedido, IItemPedidoCliente, IPedidoCliente } from '../../api/models/i-pedido';
import { IEstadoReserva } from '../../api/models/i-estado-reserva';
import { IPlato } from '../../api/models/i-plato';
import { MapaPipe } from '../../../shared/pipes/mapa-pipe';
import { MatDialog } from '@angular/material/dialog';
import type { IResourceResponse } from '@ngx-resource/core';
import { ModalCancelarReserva } from '../../components/modal-cancelar-reserva/modal-cancelar-reserva';
import { ModalModificarReserva } from '../../components/modal-modificar-reserva/modal-modificar-reserva';
import { ModalCancelarPedido } from '../../components/modal-cancelar-pedido/modal-cancelar-pedido';
import { ModalModificarPedido } from '../../components/modal-modificar-pedido/modal-modificar-pedido';
import { ModalResena } from '../../components/modal-resena/modal-resena';

// Req 16: reservas y pedidos del cliente, con filtros por fecha, estado y tipo
@Component({
  selector: 'app-mis-reservas-page',
  imports: [ReactiveFormsModule, MapaPipe],
  templateUrl: './mis-reservas-page.html'
})
export class MisReservasPage implements OnInit {
  @Input() estados: IEstadoReserva[] = [];

  reservas = signal<IReservaCliente[]>([]);
  pedidos = signal<IPedidoCliente[]>([]);
  mensaje = signal<string | null>(null);

  private motivos: Record<string, string> = {
    SIN_DISPONIBILIDAD: $localize`No hay lugar en ese turno. Elegí otro horario.`,
    ZONA_TURNO_INEXISTENTE: $localize`Ese horario no es un turno de la sucursal.`,
    MENORES_NO_PERMITIDOS: $localize`Esa zona o turno no admite menores.`,
    FECHA_PASADA: $localize`Esa fecha y hora ya pasaron o no cumplen la anticipación mínima.`,
    MAX_COMENSALES: $localize`Superaste la cantidad máxima de comensales por reserva.`,
    PLATO_NO_DISPONIBLE: $localize`Algún plato ya no está disponible.`,
    HORARIO_FUERA_DE_ATENCION: $localize`Esa hora está fuera del horario de atención de la sucursal.`,
    SIN_PLATOS: $localize`Elegí al menos un plato.`,
    YA_RETIRADO: $localize`El pedido ya se retiró.`,
    YA_EVALUADA: $localize`Ya dejaste una reseña.`,
    NO_CONCRETADA: $localize`Solo se pueden evaluar reservas y pedidos concretados.`
  };

  // El restaurante rechaza cancelar una reserva cuya fecha y hora ya pasaron
  ahora = formatDate(new Date(), 'yyyy-MM-dd HH:mm', 'en-US');

  filtroForm = new FormGroup({
    fechaDesde: new FormControl<string>('', { nonNullable: true }),
    fechaHasta: new FormControl<string>('', { nonNullable: true }),
    codEstado: new FormControl<number | null>(null),
    tipo: new FormControl<string>('', { nonNullable: true })
  });

  constructor(private _resource: ReservasResource, private _pedidos: PedidosResource, private _resenas: ResenasResource,
              private _restaurantes: RestaurantesResource, private _dialog: MatDialog) { }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    const datos = this.filtroForm.getRawValue();
    const filtros = {
      codEstado: datos.codEstado || null,
      fechaDesde: datos.fechaDesde || null,
      fechaHasta: datos.fechaHasta || null
    };
    this.reservas.set([]);
    this.pedidos.set([]);
    if (datos.tipo !== 'P') {
      this._resource.getReservas(filtros).subscribe((reservas: IReservaCliente[]) => this.reservas.set(reservas));
    }
    if (datos.tipo !== 'R') {
      this._pedidos.getPedidos(filtros).subscribe((pedidos: IPedidoCliente[]) => this.pedidos.set(pedidos));
    }
  }

  // Pide confirmación y, si acepta, cancela
  confirmarCancelacion(reserva: IReservaCliente): void {
    this._dialog.open(ModalCancelarReserva, { data: reserva.codReservaSucursal, width: '380px', autoFocus: false })
      .afterClosed().subscribe((acepto: boolean) => {
        if (acepto) {
          this.cancelar(reserva.nroReserva);
        }
      });
  }

  cancelar(nroReserva: number): void {
    this._resource.cancelarReserva({
      nroReserva: nroReserva
    }).subscribe(() => this.buscar());
  }

  // Abre el modal con los datos actuales y, si guarda, modifica
  confirmarModificacion(reserva: IReservaCliente): void {
    this._dialog.open(ModalModificarReserva, { data: reserva, width: '380px', autoFocus: false })
      .afterClosed().subscribe((datos) => {
        if (datos) {
          this.modificar(reserva.nroReserva, datos);
        }
      });
  }

  modificar(nroReserva: number, datos: { fecha: string, hora: string, adultos: number, menores: number }): void {
    this.mensaje.set(null);
    this._resource.modificarReserva({
      nroReserva: nroReserva,
      fecha: datos.fecha,
      hora: datos.hora,
      cantAdultos: datos.adultos,
      cantMenores: datos.menores
    }).subscribe({
      next: () => this.buscar(),
      error: (error: IResourceResponse) => this.mensaje.set(this.motivos[error.body?.motivo] ?? $localize`El restaurante no pudo modificar la reserva.`)
    });
  }

  puedeCancelar(reserva: IReservaCliente): boolean {
    return reserva.codEstado === 1 && `${reserva.fechaReserva} ${reserva.horaReserva}` > this.ahora;
  }

  // Req 20: igual que cancelar una reserva
  confirmarCancelacionPedido(pedido: IPedidoCliente): void {
    this._dialog.open(ModalCancelarPedido, { data: pedido.codPedidoSucursal, width: '380px', autoFocus: false })
      .afterClosed().subscribe((acepto: boolean) => {
        if (acepto) {
          this.mensaje.set(null);
          this._pedidos.cancelarPedido({ nroPedido: pedido.nroPedido }).subscribe({
            next: () => this.buscar(),
            error: (error: IResourceResponse) => this.mensaje.set(this.motivos[error.body?.motivo] ?? $localize`El restaurante no pudo cancelar el pedido.`)
          });
        }
      });
  }

  // Req 42: el modal necesita el menú del restaurante para elegir los platos
  confirmarModificacionPedido(pedido: IPedidoCliente): void {
    this._restaurantes.getMenu({ nroRestaurante: pedido.nroRestaurante }).subscribe((menu: IPlato[]) => {
      this._dialog.open(ModalModificarPedido, { data: { pedido: pedido, menu: menu }, width: '420px', autoFocus: false })
        .afterClosed().subscribe((datos) => {
          if (datos) {
            this.modificarPedido(pedido.nroPedido, datos);
          }
        });
    });
  }

  modificarPedido(nroPedido: number, datos: { fechaRetiro: string, horaRetiro: string, items: IItemPedido[] }): void {
    this.mensaje.set(null);
    this._pedidos.modificarPedido({
      nroPedido: nroPedido,
      fechaRetiro: datos.fechaRetiro,
      horaRetiro: datos.horaRetiro,
      items: datos.items
    }).subscribe({
      next: () => this.buscar(),
      error: (error: IResourceResponse) => this.mensaje.set(this.motivos[error.body?.motivo] ?? $localize`El restaurante no pudo modificar el pedido.`)
    });
  }

  puedeCancelarPedido(pedido: IPedidoCliente): boolean {
    return pedido.codEstado === 1 && `${pedido.fechaRetiro} ${pedido.horaRetiro}` > this.ahora;
  }

  platosDe(pedido: IPedidoCliente): IItemPedidoCliente[] {
    return JSON.parse(pedido.items || '[]');
  }

  // Req 22: se evalúa una reserva o un pedido concretado (ya pasó y no se canceló ni se evaluó)
  puedeEvaluar(codEstado: number, fecha: string, hora: string): boolean {
    return (codEstado === 1 || codEstado === 3) && `${fecha} ${hora}` < this.ahora;
  }

  dejarResena(codigo: string, reserva: { nroReserva?: number, nroPedido?: number }): void {
    this._dialog.open(ModalResena, { data: codigo, width: '420px', autoFocus: false })
      .afterClosed().subscribe((datos) => {
        if (datos) {
          this.mensaje.set(null);
          this._resenas.registrarResena({ ...reserva, puntaje: datos.puntaje, comentario: datos.comentario }).subscribe({
            next: () => this.buscar(),
            error: (error: IResourceResponse) => this.mensaje.set(this.motivos[error.body?.motivo] ?? $localize`No se pudo registrar la reseña.`)
          });
        }
      });
  }
}
