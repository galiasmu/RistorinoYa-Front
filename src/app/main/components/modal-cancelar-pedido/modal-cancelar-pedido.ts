import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

// Modal de cancelar pedido: pide confirmación en Mis reservas
@Component({
  selector: 'app-modal-cancelar-pedido',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-cancelar-pedido.html'
})
export class ModalCancelarPedido {

  constructor(@Inject(MAT_DIALOG_DATA) public codPedido: string, private _dialogRef: MatDialogRef<ModalCancelarPedido, boolean>) { }

  aceptar(): void {
    this._dialogRef.close(true);
  }

  cancelar(): void {
    this._dialogRef.close(false);
  }

}
