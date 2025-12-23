import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token'); // Remove token
    this.router.navigate(['/login']);  // Redirect to login
  }

  
}
