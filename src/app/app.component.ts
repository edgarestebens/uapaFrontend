import { Component, OnInit } from '@angular/core';
import { TokenService } from './services/token.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'uapafrontend';

  constructor(private tokenService: TokenService) {}
  ngOnInit(): void {
     this.tokenService.renovarToken().subscribe((ResultData) => {

      localStorage.setItem('token', ResultData.token)

        },  (error: any)  => {
          console.log(error);
        });
  }
}
