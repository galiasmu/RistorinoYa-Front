import { inject, Injectable } from '@angular/core';
import { IMessage } from '../models/i-message';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialog } from '../layouts/message-dialog/message-dialog';

// Servicio de mensajes: abre el cartel de mensajes; lo usa el manejador de errores
@Injectable()
export class AppMessageService {

  private dialog = inject(MatDialog);

  showMessage(message: IMessage): void {
    this.dialog.open(MessageDialog, {
      data: message,
      width: '380px',
      disableClose: true,
      autoFocus: false,
    });
  }

}
