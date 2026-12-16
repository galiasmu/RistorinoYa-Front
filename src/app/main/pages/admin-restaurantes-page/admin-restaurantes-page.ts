import { Component, Input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AdminRestaurantesResource } from '../../api/resources/admin-restaurantes-resource';
import type { IRestauranteAdmin } from '../../api/models/i-restaurante-admin';
import { ModalConfirmar } from '../../components/modal-confirmar/modal-confirmar';

// Req 25 a 28: lista, alta, modificación y baja de restaurantes
@Component({
  selector: 'app-admin-restaurantes-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-restaurantes-page.html'
})
export class AdminRestaurantesPage {
  @Input() restaurantes: IRestauranteAdmin[] = [];

  // null: no se muestra el formulario, 0: alta, otro: el que se modifica
  nroEditando = signal<number | null>(null);
  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  restauranteForm = new FormGroup({
    razonSocial: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    cuit: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    descripcion: new FormControl<string | null>(null),
    tipoServicio: new FormControl<string>('REST', { nonNullable: true }),
    urlServicio: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    token: new FormControl<string | null>(null),
    username: new FormControl<string | null>(null),
    password: new FormControl<string | null>(null),
    namespace: new FormControl<string | null>(null),
    serviceName: new FormControl<string | null>(null),
    portName: new FormControl<string | null>(null)
  });

  constructor(private _resource: AdminRestaurantesResource, private _dialog: MatDialog) { }

  cargar(): void {
    this._resource.getRestaurantes().subscribe((restaurantes: IRestauranteAdmin[]) => this.restaurantes = restaurantes);
  }

  nuevo(): void {
    this.limpiarMensajes();
    this.restauranteForm.reset();
    this.nroEditando.set(0);
  }

  editar(restaurante: IRestauranteAdmin): void {
    this.limpiarMensajes();
    this.restauranteForm.reset(restaurante);
    this.nroEditando.set(restaurante.nroRestaurante);
  }

  guardar(): void {
    if (this.restauranteForm.invalid) {
      this.restauranteForm.markAllAsTouched();
      return;
    }
    const actual = this.restaurantes.find(r => r.nroRestaurante === this.nroEditando());
    const restaurante = { ...this.restauranteForm.getRawValue(), nroRestaurante: this.nroEditando()!, habilitado: actual?.habilitado ?? true, cantSucursales: 0 };
    const respuesta = {
      next: () => {
        this.nroEditando.set(null);
        this.mensaje.set($localize`El restaurante se guardó.`);
        this.cargar();
      },
      error: () => this.error.set($localize`No se pudo guardar el restaurante.`)
    };
    if (this.nroEditando() === 0) {
      this._resource.insRestaurante(restaurante).subscribe(respuesta);
    } else {
      this._resource.modificarRestaurante(restaurante).subscribe(respuesta);
    }
  }

  // Trae la descripción, las sucursales y las promociones del servicio del restaurante
  sincronizar(restaurante: IRestauranteAdmin): void {
    this.limpiarMensajes();
    const datos = { nroRestaurante: restaurante.nroRestaurante };
    this._resource.actualizarRestaurante(datos).subscribe({
      next: () => this._resource.actualizarContenidos(datos).subscribe({
        next: () => {
          this.mensaje.set($localize`Se sincronizó ${restaurante.razonSocial}:restaurante:.`);
          this.cargar();
        },
        error: () => this.error.set($localize`No se pudieron traer las promociones de ${restaurante.razonSocial}:restaurante:.`)
      }),
      error: () => this.error.set($localize`El servicio de ${restaurante.razonSocial}:restaurante: no responde.`)
    });
  }

  confirmarBaja(restaurante: IRestauranteAdmin): void {
    this.limpiarMensajes();
    this._dialog.open(ModalConfirmar, { data: $localize`¿Dar de baja ${restaurante.razonSocial}:restaurante:? Deja de mostrarse en el portal.`, width: '380px', autoFocus: false })
      .afterClosed().subscribe((acepto: boolean) => {
        if (acepto) {
          this._resource.bajaRestaurante({ nroRestaurante: restaurante.nroRestaurante }).subscribe(() => this.cargar());
        }
      });
  }

  // Volver a habilitarlo es modificarlo con habilitado en true
  darDeAlta(restaurante: IRestauranteAdmin): void {
    this.limpiarMensajes();
    this._resource.modificarRestaurante({ ...restaurante, habilitado: true }).subscribe(() => this.cargar());
  }

  private limpiarMensajes(): void {
    this.mensaje.set(null);
    this.error.set(null);
  }
}
