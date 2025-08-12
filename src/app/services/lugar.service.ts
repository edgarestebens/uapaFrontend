import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LugarDTO } from '../models/lugar.model';

@Injectable({
  providedIn: 'root'
})
export class LugarService {

  private base_url = environment.base_url;

  constructor(private http: HttpClient) { }

  ListarDepartamentos(): Observable<LugarDTO[]> {
    return this.http.get<LugarDTO[]>(`${this.base_url}/lugares/departamentos`);
  }

  ListarMunicipios(departamentoId:string): Observable<LugarDTO[]> {
    return this.http.get<LugarDTO[]>(`${this.base_url}/lugares/municipios?departamentoId=${departamentoId}`);
  }

  cargarArchivo(){

  }


}
