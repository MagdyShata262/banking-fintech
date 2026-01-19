import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  url: string = 'http://localhost:4200/login';
  errorMessage = signal<string | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  async login(username: string, password: string): Promise<void> {
    try {
      const res: any = await lastValueFrom(
        this.http.post(this.url, { Username: username, Password: password }, httpOptions),
      );
      if (res && res.jwt) {
        sessionStorage.setItem('jwt', res.jwt);
        this.errorMessage.set(null);
        this.router.navigateByUrl('dashboard');
      } else if (res.Message) {
        this.errorMessage.set(res.Message);
      }
    } catch (error) {
      this.errorMessage.set('An unexpected error occurred. Please try again.');
      console.error(error);
    }
  }

  isAuthenticated(): boolean {
    return !!sessionStorage.getItem('jwt');
  }
}
