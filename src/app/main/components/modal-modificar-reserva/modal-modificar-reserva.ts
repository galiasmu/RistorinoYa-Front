import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import type { IReservaCliente } from '../../api/models/i-reserva';

// Modal de modificar reserva: nueva fecha, hora y comensales (Mis reservas)
@Component({
  selector: 'app-modal-modificar-reserva',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-modificar-reserva.html'
})
export class ModalModificarReserva {

  form = new FormGroup({
    fecha: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    hora: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    adultos: new FormControl<number>(1, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    menores: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] })
  });

  constructor(@Inject(MAT_DIALOG_DATA) public reserva: IReservaCliente, private _dialogRef: MatDialogRef<ModalModificarReserva, any>) {
    this.form.patchValue({
      fecha: reserva.fechaReserva,
      hora: reserva.horaReserva,
      adultos: reserva.cantAdultos,
      menores: reserva.cantMenores
    });
  }

  aceptar(): void {
    this._dialogRef.close(this.form.getRawValue());
  }

  cancelar(): void {
    this._dialogRef.close();
  }

}
