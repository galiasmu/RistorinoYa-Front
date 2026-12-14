import { Component, Input, OnInit, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReservasResource } from '../../api/resources/reservas-resource';
import { IReservaCliente } from '../../api/models/i-reserva';
import { IEstadoReserva } from '../../api/models/i-estado-reserva';
import { MapaPipe } from '../../../shared/pipes/mapa-pipe';
import { MatDialog } from '@angular/material/dialog';
import { ModalCancelarReserva } from '../../components/modal-cancelar-reserva/modal-cancelar-reserva';

@Component({
  selector: 'app-mis-reservas-page',
  imports: [ReactiveFormsModule, MapaPipe],
  templateUrl: './mis-reservas-page.html'
})
export class MisReservasPage implements OnInit {
  @Input() estados: IEstadoReserva[] = [];

  reservas = signal<IReservaCliente[]>([]);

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

  puedeCancelar(reserva: IReservaCliente): boolean {
    return reserva.codEstado === 1 && `${reserva.fechaReserva} ${reserva.horaReserva}` > this.ahora;
  }
}
