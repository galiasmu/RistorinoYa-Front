import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

// Req 22: puntaje y comentario de una reserva o un pedido concretado (recibe su código)
@Component({
  selector: 'app-modal-resena',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-resena.html'
})
export class ModalResena {

  puntajes = [5, 4, 3, 2, 1];

  form = new FormGroup({
    puntaje: new FormControl<number>(5, { nonNullable: true, validators: [Validators.required] }),
    comentario: new FormControl<string>('', { nonNullable: true, validators: [Validators.maxLength(1000)] })
  });

  constructor(@Inject(MAT_DIALOG_DATA) public codigo: string, private _dialogRef: MatDialogRef<ModalResena, any>) { }

  aceptar(): void {
    this._dialogRef.close(this.form.getRawValue());
  }

  cancelar(): void {
    this._dialogRef.close();
  }

}
