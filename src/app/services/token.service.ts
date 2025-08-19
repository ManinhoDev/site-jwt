import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode'



@Injectable({
  providedIn: 'root'
})
export class TokenService {

  constructor() { }

  //localstorage
  setToken(token: string){
    localStorage.setItem('token', token)
  }
  getToken(): string | null{
    return localStorage.getItem('token')
  }
  getPerfilFromToken(): string | null{
    const token = this.getToken();
    if(token){
      try{
        const decoded: any = jwtDecode(token)
        return decoded.perfil
      }catch(error){
        return null
      }
    }
    return null
  }
  isLoggedIn(): boolean{
    const token = this.getToken()
    return !!token //converte o valor em booleano - true ou false.
  }
  logout(): void{
    localStorage.removeItem('token')
  }

}
