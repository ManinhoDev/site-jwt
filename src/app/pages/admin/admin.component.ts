import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { TokenService } from '../../services/token.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

//HttpHeaders - biblioteca usada para definir e manipular cabeçalhos(header)
// em http em requisições feitas com httpClient


@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit{

  message = ''

  constructor(private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ){}
  ngOnInit(): void {
    this.getMessage()
  }

  getMessage(): void {
    //cria um cabeçalho de requisição, incluindo o token jwtno formato Bearer
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${this.tokenService.getToken()}`
    });
    //enviando o token no cabeçalho
    this.http.get<any>('http://localhost:3049/api/admin', {headers}).subscribe({
      //resposta bem sucedida
      next: (response) => {
        this.message = response.message;
      },
      error: (err) => {
        this.message = 'Erro ao carregar a mensagem de administrador!'
        this.tokenService.logout()
      }

    })
  }
  //
  //apagar o token e dar um tempo de 2 segundos de direcionamento para rota /login
  logout(): void{
    this.tokenService.logout()
    if(confirm('Deseja realmente sair')){
    setTimeout( () => {
      this.router.navigate(['/login'])
    }, 2000 )}
  }
}
