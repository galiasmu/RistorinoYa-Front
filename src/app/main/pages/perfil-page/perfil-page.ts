import { Component, Input, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientesResource } from '../../api/resources/clientes-resource';
import { AuthService } from '../../../core/services/auth-service';
import type { ICliente } from '../../api/models/i-cliente';
import { ILocalidad } from '../../api/models/i-localidad';
import { IValorPreferencia } from '../../api/models/i-valor-preferencia';
import { IPreferenciaCliente } from '../../api/models/i-registro';
import { IRestaurante } from '../../api/models/i-restaurante';
import { RouterModule } from '@angular/router';

// Página Mi perfil: datos, clave, preferencias y favoritos del cliente
@Component({
  selector: 'app-perfil-page',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './perfil-page.html'
})
export class PerfilPage implements OnInit {
  @Input() cliente!: ICliente;
  @Input() localidades: ILocalidad[] = [];
  @Input() preferencias: IValorPreferencia[] = [];
  @Input() misPreferencias: IPreferenciaCliente[] = [];
  @Input() favoritos: IRestaurante[] = [];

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
  seleccionadas: IPreferenciaCliente[] = [];

  constructor(private _resource: ClientesResource, private _auth: AuthService) { }

  ngOnInit(): void {
    this.perfilForm.patchValue(this.cliente);
    // Arranca con las preferencias que ya tiene
    this.seleccionadas = [...this.misPreferencias];
  }

  get categorias(): string[] {
    return [...new Set(this.preferencias.map(p => p.categoria))];
  }

  valoresDe(categoria: string): IValorPreferencia[] {
    return this.preferencias.filter(p => p.categoria === categoria);
  }

  estaTildada(valor: IValorPreferencia): boolean {
    return this.seleccionadas.some(p => p.codCategoria === valor.codCategoria && p.nroValorDominio === valor.nroValorDominio);
  }

  cambiarPreferencia(valor: IValorPreferencia, event: Event): void {
    if ((event.target as HTMLInputElement).checked) {
      this.seleccionadas.push({ codCategoria: valor.codCategoria, nroValorDominio: valor.nroValorDominio });
    }
    else {
      this.seleccionadas = this.seleccionadas.filter(p => p.nroValorDominio !== valor.nroValorDominio || p.codCategoria !== valor.codCategoria);
    }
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

  // Req 21
  quitarFavorito(restaurante: IRestaurante): void {
    this._resource.quitarFavorito({ nroRestaurante: restaurante.nroRestaurante }).subscribe(() =>
      this.favoritos = this.favoritos.filter(f => f.nroRestaurante !== restaurante.nroRestaurante));
  }

  // Req 8
  guardarPreferencias(): void {
    this.mensaje.set(null);
    this.error.set(null);
    this._resource.modificarPreferencias(this.seleccionadas).subscribe({
      next: () => this.mensaje.set($localize`Tus preferencias se guardaron.`),
      error: () => this.error.set($localize`No se pudieron guardar tus preferencias.`)
    });
  }
}
