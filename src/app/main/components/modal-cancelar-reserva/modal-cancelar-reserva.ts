import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

// Modal de cancelar reserva: pide confirmación en Mis reservas
@Component({
  selector: 'app-modal-cancelar-reserva',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-cancelar-reserva.html'
})
export class ModalCancelarReserva {

  constructor(@Inject(MAT_DIALOG_DATA) public codReserva: string, private _dialogRef: MatDialogRef<ModalCancelarReserva, boolean>) { }

  aceptar(): void {
    this._dialogRef.close(true);
  }

  cancelar(): void {
    this._dialogRef.close(false);
  }

}
