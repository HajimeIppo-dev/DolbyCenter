import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../core/services/movie.service';
import { MovieCardComponent } from '../../shared/components/movie-card/movie-card.component';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  template: `
    <!-- Bootstrap Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary fixed-top">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" href="#">
          DOLBY <span class="text-primary">CINEMA</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link active" href="#">Movies</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Coming Soon</a>
            </li>
          </ul>
          <div class="d-flex align-items-center gap-3">
            <span class="text-light">Welcome, {{ authService.user()?.name }}</span>
            <button (click)="logout()" class="btn btn-outline-primary btn-sm">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content with Bootstrap Container -->
    <div class="container tw-pt-24 tw-pb-12">
      <!-- Header -->
      <div class="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 class="display-6 fw-bold text-white">NOW SHOWING</h2>
          <p class="text-secondary lead">Experience the latest blockbusters in Dolby Cinema</p>
        </div>
      </div>

      <!-- Movie Grid using Bootstrap Grid -->
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        @for (movie of movies; track movie.id) {
          <div class="col">
            <app-movie-card [movie]="movie" />
          </div>
        }
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent {
  private movieService = inject(MovieService);
  protected authService = inject(AuthService);
  
  movies = this.movieService.getMovies();

  logout() {
    this.authService.logout();
  }
}
