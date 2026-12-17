import { Component, Inject } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import type { IItemPedido, IItemPedidoCliente, IPedidoCliente } from '../../api/models/i-pedido';
import type { IPlato } from '../../api/models/i-plato';

// Modal de modificar pedido: nueva fecha, hora y platos (Mis reservas)
// Recibe el pedido y el menú del restaurante; devuelve la fecha, la hora y los platos nuevos
@Component({
  selector: 'app-modal-modificar-pedido',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './modal-modificar-pedido.html'
})
export class ModalModificarPedido {

  form = new FormGroup({
    fechaRetiro: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    horaRetiro: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    cantidades: new FormArray<FormControl<number>>([])
  });

  constructor(@Inject(MAT_DIALOG_DATA) public datos: { pedido: IPedidoCliente, menu: IPlato[] },
              private _dialogRef: MatDialogRef<ModalModificarPedido, any>) {
    const items: IItemPedidoCliente[] = JSON.parse(datos.pedido.items || '[]');
    this.form.patchValue({ fechaRetiro: datos.pedido.fechaRetiro, horaRetiro: datos.pedido.horaRetiro });
    datos.menu.forEach(plato => this.form.controls.cantidades.push(new FormControl<number>(
      items.find(item => item.nroPlato === plato.nroPlato)?.cantidad ?? 0,
      { nonNullable: true, validators: [Validators.min(0)] })));
  }

  aceptar(): void {
    const valores = this.form.getRawValue();
    const items: IItemPedido[] = this.datos.menu
      .map((plato, i) => ({ nroPlato: plato.nroPlato, cantidad: valores.cantidades[i] }))
      .filter(item => item.cantidad > 0);
    this._dialogRef.close({ fechaRetiro: valores.fechaRetiro, horaRetiro: valores.horaRetiro, items: items });
  }

  cancelar(): void {
    this._dialogRef.close();
  }

}
