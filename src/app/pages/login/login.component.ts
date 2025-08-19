import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { TokenService } from '../../services/token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
usuario = '';
senha = '';
errorMessage = ''

constructor(
  private authService: AuthService,
  private tokenService: TokenService,
  private router: Router
){}
onLogin(){
    this.authService.login({usuario: this.usuario, senha: this.senha}).subscribe({
      //login bem sucedido
      next: (response) => {
        this.tokenService.setToken(response.token)//verifica o token gerado no back
        const perfil = this.tokenService.getPerfilFromToken()//obtem o perfil do usuário
        //redirecionar de acordo com o perfil do usuário
        if(perfil === 'ADM'){
          this.router.navigate(['/admin'])//direciona para página admin
        }else if (perfil === 'USER'){
          this.router.navigate(['/user'])//direciona para página admin
        }
      },
      error: (err) => {
        this.errorMessage = 'Usuários e senha inválidos!!'
      }
    })
  }}
