import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

private base_url = environment.base_url;

  constructor(private http: HttpClient) { }

    renovarToken(): Observable<any> {
    return this.http.get<any>(`${this.base_url}/token/generar-token`);
  }
}
