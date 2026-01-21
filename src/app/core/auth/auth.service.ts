import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Using a signal for reactive state management
  readonly isAuthenticated = signal<boolean>(false);
  readonly user = signal<{ name: string; email: string } | null>(null);

  constructor(private router: Router) {}

  login(email: string): void {
    // Mock login logic
    this.isAuthenticated.set(true);
    this.user.set({ name: 'Demo User', email });
    this.router.navigate(['/dashboard']); // Navigate to dashboard after login
  }

  logout(): void {
    this.isAuthenticated.set(false);
    this.user.set(null);
    this.router.navigate(['/login']);
  }
}
