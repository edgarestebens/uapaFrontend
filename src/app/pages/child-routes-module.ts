import { NgModule } from '@angular/core';
import { RouterModule, Routes} from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard.component';
import { ListarDepartamentosComponent } from './departamentos/listar-departamentos/listar-departamentos.component';
import { ListarMunicipiosComponent } from './municipios/listar-municipios/listar-municipios.component';


const childRoutes: Routes = [
            { path: '', component: DashboardComponent},
            { path: 'departamentos', component: ListarDepartamentosComponent},
            { path: 'municipios', component: ListarMunicipiosComponent},


]
@NgModule({
  declarations: [],
    imports: [ RouterModule.forChild(childRoutes) ],
    exports: [ RouterModule ]
})
export class ChildRoutesModule { }
