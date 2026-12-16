import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminClientesResource } from '../../api/resources/admin-clientes-resource';
import type { ICliente } from '../../api/models/i-cliente';

// Req 23 y 24: lista de usuarios y modificación
@Component({
  selector: 'app-admin-usuarios-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-usuarios-page.html'
})
export class AdminUsuariosPage implements OnInit {

  clientes = signal<ICliente[]>([]);
  elegido = signal<ICliente | null>(null);
  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  filtroForm = new FormGroup({
    texto: new FormControl<string>('', { nonNullable: true }),
    habilitado: new FormControl<boolean | null>(null)
  });

  clienteForm = new FormGroup({
    nombre: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    apellido: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    telefonos: new FormControl<string>('', { nonNullable: true }),
    habilitado: new FormControl<boolean>(true, { nonNullable: true }),
    rol: new FormControl<string>('CLIENTE', { nonNullable: true })
  });

  constructor(private _resource: AdminClientesResource) { }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    const datos = this.filtroForm.getRawValue();
    this._resource.getClientes({
      texto: datos.texto || null,
      habilitado: datos.habilitado
    }).subscribe((clientes: ICliente[]) => this.clientes.set(clientes));
  }

  editar(cliente: ICliente): void {
    this.mensaje.set(null);
    this.error.set(null);
    this.elegido.set(cliente);
    this.clienteForm.reset({ ...cliente, telefonos: cliente.telefonos ?? '' });
  }

  guardar(): void {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }
    this._resource.modificarCliente({ ...this.elegido()!, ...this.clienteForm.getRawValue() }).subscribe({
      next: () => {
        this.elegido.set(null);
        this.mensaje.set($localize`El usuario se guardó.`);
        this.buscar();
      },
      error: () => this.error.set($localize`No se pudo guardar el usuario.`)
    });
  }
}
