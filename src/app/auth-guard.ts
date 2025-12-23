import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    if (token === 'logged_in') {
      return true;
    }

    this.router.navigate(['/login']); // Redirect if not logged in
    return false;
  }
}
