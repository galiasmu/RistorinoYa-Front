import { Component, Input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientesResource } from '../../api/resources/clientes-resource';
import { AuthService } from '../../../core/services/auth-service';
import type { ICliente } from '../../api/models/i-cliente';
import { ILocalidad } from '../../api/models/i-localidad';

@Component({
  selector: 'app-perfil-page',
  imports: [ReactiveFormsModule],
  templateUrl: './perfil-page.html'
})
export class PerfilPage implements OnInit {
  @Input() cliente!: ICliente;
  @Input() localidades: ILocalidad[] = [];

  perfilForm = new FormGroup({
    apellido: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    nombre: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    telefonos: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    nroLocalidad: new FormControl<number | null>(null, { validators: [Validators.required] })
  });

  claveForm = new FormGroup({
    claveActual: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    claveNueva: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
    confirmarClave: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  constructor(private _resource: ClientesResource, private _auth: AuthService) { }

  ngOnInit(): void {
    this.perfilForm.patchValue(this.cliente);
  }

  guardar(): void {
    if (this.perfilForm.invalid) {
      this.perfilForm.markAllAsTouched();
      return;
    }
    this.mensaje.set(null);
    this.error.set(null);
    this._resource.modificarPerfil({ ...this.cliente, ...this.perfilForm.getRawValue() }).subscribe({
      next: (cliente: ICliente) => {
        this.cliente = cliente;
        // El nombre de arriba a la derecha sale de la sesión
        this._auth.iniciarSesion({ ...this._auth.sesion()!, apellido: cliente.apellido, nombre: cliente.nombre });
        this.mensaje.set($localize`Tus datos se guardaron.`);
      },
      error: () => this.error.set($localize`No se pudieron guardar tus datos.`)
    });
  }

  cambiarClave(): void {
    if (this.claveForm.invalid) {
      this.claveForm.markAllAsTouched();
      return;
    }
    this.mensaje.set(null);
    this.error.set(null);

    const datos = this.claveForm.getRawValue();
    if (datos.claveNueva !== datos.confirmarClave) {
        this.error.set($localize`Las claves no coinciden`);
        return;
}
    this._resource.modificarClave({ claveActual: datos.claveActual, claveNueva: datos.claveNueva }).subscribe({
      next: () => {
        this.mensaje.set($localize`Tu clave se cambió.`);
        this.claveForm.reset();
      },
      error: () => this.error.set($localize`La clave actual no es correcta`)
    });
  }
}
