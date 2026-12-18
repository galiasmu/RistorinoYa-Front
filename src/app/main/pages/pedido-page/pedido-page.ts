import { Component, Input, OnInit, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import type { IResourceResponse } from '@ngx-resource/core';
import { PedidosResource } from '../../api/resources/pedidos-resource';
import { ISucursal, IZona } from '../../api/models/i-sucursal';
import { IPlato } from '../../api/models/i-plato';
import { IPedidoResponse } from '../../api/models/i-pedido';
import { AuthService } from '../../../core/services/auth-service';
import { MapaPipe } from '../../../shared/pipes/mapa-pipe';

// Página /pedir: arma un pedido para retirar con el menú, la fecha y la hora
@Component({
  selector: 'app-pedido-page',
  imports: [ReactiveFormsModule, RouterModule, MapaPipe],
  templateUrl: './pedido-page.html'
})
export class PedidoPage implements OnInit {
  @Input() nroSucursal!: string;
  @Input() sucursales: ISucursal[] = [];
  @Input() menu: IPlato[] = [];

  sucursal!: ISucursal;
  hoy = formatDate(new Date(), 'yyyy-MM-dd', 'en-US');

  // Una cantidad por cada plato del menú, en el mismo orden
  pedidoForm = new FormGroup({
    fechaRetiro: new FormControl<string>(this.hoy, { nonNullable: true, validators: [Validators.required] }),
    horaRetiro: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    cantidades: new FormArray<FormControl<number>>([])
  });

  pedido = signal<IPedidoResponse | null>(null);
  mensaje = signal<string | null>(null);

  private motivos: Record<string, string> = {
    PLATO_NO_DISPONIBLE: $localize`Algún plato ya no está disponible.`,
    HORARIO_FUERA_DE_ATENCION: $localize`Esa hora está fuera del horario de atención de la sucursal.`,
    FECHA_PASADA: $localize`Esa fecha y hora ya pasaron.`,
    SIN_PLATOS: $localize`Elegí al menos un plato.`
  };

  constructor(private _pedidos: PedidosResource, private _auth: AuthService, private _router: Router) { }

  ngOnInit(): void {
    this.sucursal = this.sucursales.find(s => s.nroSucursal === Number(this.nroSucursal))!;
    this.menu.forEach(() => this.pedidoForm.controls.cantidades.push(
      new FormControl<number>(0, { nonNullable: true, validators: [Validators.min(0)] })));
  }

  // Los turnos de la sucursal, para elegir la hora de retiro
  get horarios(): string {
    const zonas: IZona[] = JSON.parse(this.sucursal.zonas || '[]');
    return [...new Set(zonas.flatMap(z => z.turnos.map(t => `${t.hora_desde} - ${t.hora_hasta}`)))].sort().join(', ');
  }

  get total(): number {
    return this.pedidoForm.controls.cantidades.getRawValue()
      .reduce((suma, cantidad, i) => suma + cantidad * this.menu[i].precio, 0);
  }

  // Req 19/41: el login se pide recién al confirmar. El restaurante valida los platos y el horario y calcula el importe.
  confirmarPedido(): void {
    if (!this._auth.logueado()) {
      this._router.navigate(['/login'], { queryParams: { returnUrl: this._router.url } });
      return;
    }
    const datos = this.pedidoForm.getRawValue();

    this.mensaje.set(null);
    this._pedidos.confirmarPedido({
      nroRestaurante: this.sucursal.nroRestaurante,
      nroSucursal: this.sucursal.nroSucursal,
      fechaRetiro: datos.fechaRetiro,
      horaRetiro: datos.horaRetiro,
      items: this.menu
        .map((plato, i) => ({ nroPlato: plato.nroPlato, cantidad: datos.cantidades[i] }))
        .filter(item => item.cantidad > 0)
    }).subscribe({
      next: (pedido: IPedidoResponse) => this.pedido.set(pedido),
      error: (error: IResourceResponse) => this.mensaje.set(this.motivos[error.body?.motivo] ?? $localize`El restaurante no pudo registrar el pedido.`)
    });
  }
}
