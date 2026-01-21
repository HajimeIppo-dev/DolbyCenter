import { Component, Input } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Movie } from '../../../core/services/movie.service';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tw-group tw-relative tw-bg-dark tw-rounded-sm tw-overflow-hidden tw-cursor-pointer tw-transition-transform tw-duration-300 hover:tw-scale-105 hover:tw-shadow-[0_0_20px_rgba(0,136,255,0.3)]">
      <!-- Poster Image -->
      <div class="tw-aspect-[2/3] tw-w-full tw-relative">
        <img 
          [src]="movie.posterUrl" 
          [alt]="movie.title" 
          class="tw-w-full tw-h-full tw-object-cover tw-transition-opacity tw-duration-300 group-hover:tw-opacity-40"
        >
        <!-- Overlay Content (Visible on Hover) -->
        <div class="tw-absolute tw-inset-0 tw-flex tw-flex-col tw-justify-end tw-p-4 tw-opacity-0 group-hover:tw-opacity-100 tw-transition-opacity tw-duration-300">
          <button class="tw-bg-neonBlue tw-text-white tw-font-bold tw-py-2 tw-px-4 tw-rounded-sm tw-uppercase tw-tracking-wider tw-mb-2">
            Book Ticket
          </button>
          <button class="tw-border tw-border-white tw-text-white tw-font-bold tw-py-2 tw-px-4 tw-rounded-sm tw-uppercase tw-tracking-wider hover:tw-bg-white hover:tw-text-black tw-transition-colors">
            Details
          </button>
        </div>
      </div>

      <!-- Info -->
      <div class="tw-p-4">
        <h3 class="tw-text-white tw-font-bold tw-text-lg tw-truncate">{{ movie.title }}</h3>
        <div class="tw-flex tw-justify-between tw-items-center tw-mt-2 tw-text-sm tw-text-gray-400">
          <span>{{ movie.duration }}</span>
          <span class="tw-border tw-border-gray-600 tw-px-1 tw-rounded-xs">{{ movie.rating }}</span>
        </div>
        <div class="tw-mt-2 tw-flex tw-flex-wrap tw-gap-1">
          @for (genre of movie.genres; track genre) {
            <span class="tw-text-xs tw-text-neonBlue">{{ genre }}</span>
          }
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
}
