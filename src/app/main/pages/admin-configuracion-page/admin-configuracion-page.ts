import { Component, Input, OnInit, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReglasResource } from '../../api/resources/reglas-resource';
import { CostosResource } from '../../api/resources/costos-resource';
import type { IRegla } from '../../api/models/i-regla';
import type { ICosto } from '../../api/models/i-costo';

// Req 30 (reglas del portal) y Req 31 (tasas por reserva y por clic)
@Component({
  selector: 'app-admin-configuracion-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-configuracion-page.html'
})
export class AdminConfiguracionPage implements OnInit {
  @Input() reglas: IRegla[] = [];
  @Input() costos: ICosto[] = [];

  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  // Los nombres de la base están en español: acá se traducen por código
  nombresReglas: Record<string, string> = {
    MAX_COMENSALES: $localize`Máximo de comensales por reserva`,
    DIAS_VIGENCIA_PROMOS: $localize`Días de vigencia de las promociones`
  };

  // Un control por regla, en el mismo orden que la lista
  reglasForm = new FormArray<FormControl<number>>([]);

  costoForm = new FormGroup({
    tipoCosto: new FormControl<string>('RESERVA', { nonNullable: true }),
    fechaIniVigencia: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    monto: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required, Validators.min(0)] })
  });

  constructor(private _reglas: ReglasResource, private _costos: CostosResource) { }

  ngOnInit(): void {
    this.reglas.forEach(regla => this.reglasForm.push(
      new FormControl<number>(regla.valor, { nonNullable: true, validators: [Validators.required, Validators.min(1)] })));
  }

  guardarReglas(): void {
    if (this.reglasForm.invalid) {
      this.reglasForm.markAllAsTouched();
      return;
    }
    this.limpiarMensajes();
    const valores = this.reglasForm.getRawValue();
    this._reglas.modificarReglas(this.reglas.map((regla, i) => ({ ...regla, valor: valores[i] }))).subscribe({
      next: () => this.mensaje.set($localize`Las reglas se guardaron.`),
      error: () => this.error.set($localize`No se pudieron guardar las reglas.`)
    });
  }

  // La tasa nueva rige desde la fecha elegida; la anterior vence el día antes
  agregarCosto(): void {
    if (this.costoForm.invalid) {
      this.costoForm.markAllAsTouched();
      return;
    }
    this.limpiarMensajes();
    this._costos.insCosto(this.costoForm.getRawValue()).subscribe({
      next: () => {
        this.mensaje.set($localize`La tasa se guardó.`);
        this._costos.getCostos().subscribe((costos: ICosto[]) => this.costos = costos);
      },
      error: () => this.error.set($localize`No se pudo guardar la tasa.`)
    });
  }

  private limpiarMensajes(): void {
    this.mensaje.set(null);
    this.error.set(null);
  }
}
