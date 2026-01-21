import { Injectable, signal } from '@angular/core';

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  rating: string;
  duration: string; // e.g., "2h 15m"
  genres: string[];
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  // Signal to hold the list of movies
  readonly movies = signal<Movie[]>([
    {
      id: '1',
      title: 'Inception',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/9gk7admal4zl67YrxIo1IGteo79.jpg',
      rating: 'PG-13',
      duration: '2h 28m',
      genres: ['Sci-Fi', 'Action', 'Thriller']
    },
    {
      id: '2',
      title: 'Dune: Part Two',
      description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
      rating: 'PG-13',
      duration: '2h 46m',
      genres: ['Sci-Fi', 'Adventure']
    },
    {
      id: '3',
      title: 'Interstellar',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniL6E8ahDnMNatnZsUh8qU.jpg',
      rating: 'PG-13',
      duration: '2h 49m',
      genres: ['Sci-Fi', 'Drama']
    },
    {
      id: '4',
      title: 'Blade Runner 2049',
      description: 'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who\'s been missing for thirty years.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
      rating: 'R',
      duration: '2h 44m',
      genres: ['Sci-Fi', 'Thriller']
    }
  ]);

  getMovies(): Movie[] {
    return this.movies();
  }

  getMovieById(id: string): Movie | undefined {
    return this.movies().find(m => m.id === id);
  }
}
