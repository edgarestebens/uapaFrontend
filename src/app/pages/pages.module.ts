import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListarDepartamentosComponent } from './departamentos/listar-departamentos/listar-departamentos.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RouterModule } from '@angular/router';
import { PagesComponent } from './pages.component';
import { MaterialModule } from '../material.module';
import { SharedModule } from '../shared/shared.module';
import { ListarMunicipiosComponent } from './municipios/listar-municipios/listar-municipios.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@siemens/ngx-datatable';

@NgModule({
  declarations: [
    ListarDepartamentosComponent,
    DashboardComponent,
    PagesComponent,
    ListarMunicipiosComponent
  ],
  exports:[
    PagesComponent,
    ListarDepartamentosComponent,
    DashboardComponent,
    ListarMunicipiosComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    MaterialModule,
    SharedModule,
    FormsModule,
    NgxDatatableModule,
    ReactiveFormsModule
  ]
})
export class PagesModule { }
