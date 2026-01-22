import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/auth.service';
import { loginNaming } from '../../constants/login.constants';
import { LoginModel } from '../../models/login.model';
import {email, form, FormField, required, submit} from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  //constants
  loginConst = loginNaming

  //forms
  loginModel = signal<LoginModel>({
    email : '',
    password : ''
  })
  
  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
    required(schemaPath.password, {message: 'Password is required'});
  });
  showPassword = signal(false);

  
  togglePassword(): void {
    this.showPassword.update(val => !val);
  }

  onSubmit(): void {
   
  }
}
