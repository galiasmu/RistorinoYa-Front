import { Component, Input, OnInit, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReservasResource } from '../../api/resources/reservas-resource';
import { IReservaCliente } from '../../api/models/i-reserva';
import { IEstadoReserva } from '../../api/models/i-estado-reserva';
import { MapaPipe } from '../../../shared/pipes/mapa-pipe';
import { MatDialog } from '@angular/material/dialog';
import type { IResourceResponse } from '@ngx-resource/core';
import { ModalCancelarReserva } from '../../components/modal-cancelar-reserva/modal-cancelar-reserva';
import { ModalModificarReserva } from '../../components/modal-modificar-reserva/modal-modificar-reserva';

@Component({
  selector: 'app-mis-reservas-page',
  imports: [ReactiveFormsModule, MapaPipe],
  templateUrl: './mis-reservas-page.html'
})
export class MisReservasPage implements OnInit {
  @Input() estados: IEstadoReserva[] = [];

  reservas = signal<IReservaCliente[]>([]);
  mensaje = signal<string | null>(null);

  private motivos: Record<string, string> = {
    SIN_DISPONIBILIDAD: $localize`No hay lugar en ese turno. Elegí otro horario.`,
    ZONA_TURNO_INEXISTENTE: $localize`Ese horario no es un turno de la sucursal.`,
    MENORES_NO_PERMITIDOS: $localize`Esa zona o turno no admite menores.`,
    FECHA_PASADA: $localize`Esa fecha y hora ya pasaron o no cumplen la anticipación mínima.`,
    MAX_COMENSALES: $localize`Superaste la cantidad máxima de comensales por reserva.`
  };

  // El restaurante rechaza cancelar una reserva cuya fecha y hora ya pasaron
  ahora = formatDate(new Date(), 'yyyy-MM-dd HH:mm', 'en-US');

  filtroForm = new FormGroup({
    fechaDesde: new FormControl<string>('', { nonNullable: true }),
    fechaHasta: new FormControl<string>('', { nonNullable: true }),
    codEstado: new FormControl<number | null>(null)
  });

  constructor(private _resource: ReservasResource, private _dialog: MatDialog) { }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    const datos = this.filtroForm.getRawValue();
    this._resource.getReservas({
      codEstado: datos.codEstado || null,
      fechaDesde: datos.fechaDesde || null,
      fechaHasta: datos.fechaHasta || null
    }).subscribe((reservas: IReservaCliente[]) => this.reservas.set(reservas));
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
}
