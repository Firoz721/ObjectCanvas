import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  loginForm: any;
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;

    // ✅ Simple Login Validation
    if (username === 'Admin' && password === 'Firoz_123') {
      this.errorMessage = '';

      // ✅ Save token for AuthGuard
      localStorage.setItem('token', 'logged_in');

      // ✅ Redirect to dashboard
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = '❌ Incorrect Username or Password!';
    }
  }
  ngOnInit() {
  if (localStorage.getItem('token') === 'logged_in') {
    this.router.navigate(['/dashboard']);
  }
}

}
