import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import type { IMessage } from '../../models/i-message';

// Cartel de mensajes: lo abre AppMessageService para mostrar errores
@Component({
  selector: 'app-message-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './message-dialog.html',
  styleUrl: './message-dialog.css',
})
export class MessageDialog implements OnInit{

  title!: string;

  constructor(@Inject(MAT_DIALOG_DATA) public message: IMessage, public ref: MatDialogRef<MessageDialog>) {}

  ngOnInit(): void {
    this.title = this.message.title || $localize`Mensaje de error`;
  }

}
