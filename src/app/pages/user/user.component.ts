import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { TokenService } from '../../services/token.service';

//No Angular, HttpHeaders é uma classe da biblioteca @angular/common/http usada para definir e
//manipular cabeçalhos (headers) HTTP em requisições feitas com o HttpClient.

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {
  message = '';

  constructor(private http: HttpClient, private tokenService: TokenService) {}

  ngOnInit(): void {
    this.getMessage();
  }

  getMessage(): void {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.tokenService.getToken()}`
    });

    this.http.get<any>('http://localhost:3049/api/user', { headers }).subscribe({
      next: (response) => {
        this.message = response.message;
      },
      error: (err) => {
        this.message = 'Erro ao carregar a mensagem de usuário.';
        this.tokenService.logout();
      }
    });
  }

  logout(): void {
    this.tokenService.logout();
  }
}
