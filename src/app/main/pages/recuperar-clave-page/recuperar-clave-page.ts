import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthResource } from '../../api/resources/auth-resource';

// Req 3: recuperar la clave sin mail, con el correo y el teléfono que el cliente registró
@Component({
  selector: 'app-recuperar-clave-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './recuperar-clave-page.html'
})
export class RecuperarClavePage {

  recuperarForm = new FormGroup({
    correo: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    telefonos: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    claveNueva: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
    confirmacionClave: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
  });

  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  constructor(private _resource: AuthResource) { }

  recuperar(): void {
    if (this.recuperarForm.invalid) {
      this.recuperarForm.markAllAsTouched();
      return;
    }
    this.mensaje.set(null);
    this.error.set(null);

    const datos = this.recuperarForm.getRawValue();
    if (datos.claveNueva !== datos.confirmacionClave) {
      this.error.set($localize`Las claves no coinciden`);
      return;
    }
    this._resource.recuperarClave(datos).subscribe({
      next: () => {
        this.mensaje.set($localize`Tu clave se cambió. Ya podés iniciar sesión.`);
        this.recuperarForm.reset();
      },
      error: () => this.error.set($localize`El correo y el teléfono no coinciden con los de ningún cliente.`)
    });
  }
}
