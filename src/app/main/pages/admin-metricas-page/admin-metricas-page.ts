import { Component, OnInit, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MetricasResource } from '../../api/resources/metricas-resource';
import type { IMetricas } from '../../api/models/i-metricas';

// Req 29: métricas de uso del portal y estado de los servicios de cada restaurante
@Component({
  selector: 'app-admin-metricas-page',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-metricas-page.html'
})
export class AdminMetricasPage implements OnInit {

  metricas = signal<IMetricas | null>(null);

  // Por defecto, el mes en curso
  filtroForm = new FormGroup({
    fechaDesde: new FormControl<string>(formatDate(new Date(), 'yyyy-MM-01', 'en-US'), { nonNullable: true, validators: [Validators.required] }),
    fechaHasta: new FormControl<string>(formatDate(new Date(), 'yyyy-MM-dd', 'en-US'), { nonNullable: true, validators: [Validators.required] })
  });

  constructor(private _resource: MetricasResource) { }

  ngOnInit(): void {
    this.buscar();
  }

  buscar(): void {
    if (this.filtroForm.invalid) {
      return;
    }
    this._resource.getMetricas(this.filtroForm.getRawValue())
      .subscribe((metricas: IMetricas) => this.metricas.set(metricas));
  }
}
