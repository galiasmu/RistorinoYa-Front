import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

// Pregunta antes de una baja o un borrado del administrador
@Component({
  selector: 'app-modal-confirmar',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-confirmar.html'
})
export class ModalConfirmar {

  constructor(@Inject(MAT_DIALOG_DATA) public mensaje: string, private _dialogRef: MatDialogRef<ModalConfirmar, boolean>) { }

  aceptar(): void {
    this._dialogRef.close(true);
  }

  cancelar(): void {
    this._dialogRef.close(false);
  }

}
