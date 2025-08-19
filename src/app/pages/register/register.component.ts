import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  usuario = '';
  senha = '';
  perfil = 'USER';
  successMessage = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}
  onRegister() {
    this.authService
      .register({
        usuario: this.usuario,
        senha: this.senha,
        perfil: this.perfil,
      })
      .subscribe({
        next: (response) => {
          this.successMessage =
            'Cadastro realizado com sucesso! Redirecionando para login..';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (err) => {
          this.errorMessage =
            'Erro ao conectar. Verifique se o usuário já existe.';
        },
      });
  }
}
