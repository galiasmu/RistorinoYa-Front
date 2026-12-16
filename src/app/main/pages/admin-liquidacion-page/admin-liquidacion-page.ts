import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LiquidacionesResource } from '../../api/resources/liquidaciones-resource';
import type { ILiquidacion } from '../../api/models/i-liquidacion';

// RNF: liquidación mensual de fees (el endpoint ya existía; esta es su pantalla)
@Component({
  selector: 'app-admin-liquidacion-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-liquidacion-page.html'
})
export class AdminLiquidacionPage {

  liquidaciones = signal<ILiquidacion[] | null>(null);

  filtroForm = new FormGroup({
    anio: new FormControl<number>(new Date().getFullYear(), { nonNullable: true, validators: [Validators.required] }),
    mes: new FormControl<number>(new Date().getMonth() + 1, { nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(12)] })
  });

  constructor(private _resource: LiquidacionesResource) { }

  liquidar(): void {
    if (this.filtroForm.invalid) {
      this.filtroForm.markAllAsTouched();
      return;
    }
    this._resource.getLiquidacion(this.filtroForm.getRawValue())
      .subscribe((liquidaciones: ILiquidacion[]) => this.liquidaciones.set(liquidaciones));
  }
}
