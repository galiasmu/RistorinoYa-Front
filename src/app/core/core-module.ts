import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from './services/loader-service';
import { AppMessageService } from './services/app-message-service';
import { AuthService } from './services/auth-service';

// Módulo del core: provee AuthService, LoaderService y AppMessageService
@NgModule({
  declarations: [ ],
  imports: [
    CommonModule
  ],
  providers: [
    LoaderService,
    AppMessageService,
    AuthService
  ],
  exports: [ ]
})
export class CoreModule { }
