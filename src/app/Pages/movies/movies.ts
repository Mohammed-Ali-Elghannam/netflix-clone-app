import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../Core/Models/movie';
import { MovieCard } from "../../Components/movie-card/movie-card";
import { MovieService } from '../../Core/Services/movie';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-movies',
  imports: [CommonModule, FormsModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.scss',
})
export class Movies implements OnInit {

  movies: Movie[] = [];
  allResults: Movie[] = [];
  genres: any[] = [];

  years = Array.from({ length: 80 }, (_, i) => 2026 - i);

  searchTerm = '';
  selectedGenre = '';
  selectedGenreName = '';
  selectedYear = '';

  currentPage = 1;
  totalPages = 1;

  isSearchMode = false;

  searchSubject: Subject<string> = new Subject();

  private _movieService = inject(MovieService);

  categories = ['Top Rated', 'Popular', 'Trending', 'Now Playing'];
  activeCategory = this.categories[0];

  ngOnInit(): void {
    this.loadGenres();
    this.loadTopRatedMovies(this.currentPage);

    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe(term => this.runSearch(term));
  }

  /* ================= SEARCH ================= */

  onSearch(): void {
    this.searchSubject.next(this.searchTerm);
  }

  runSearch(query: string): void {
    this.searchTerm = query;

    if (query.trim()) {
      this.isSearchMode = true;
      this.currentPage = 1;
      this.fetchSearchResults();
    } else {
      this.isSearchMode = false;
      this.currentPage = 1;
      this.filterMoviesByCategory(this.activeCategory);
    }
  }

  fetchSearchResults(): void {
    this._movieService
      .getSearchMovies(this.searchTerm, this.currentPage)
      .subscribe((res: any) => {
        this.allResults = res.results;
        this.totalPages = res.total_pages;
        this.applySearchFilters();
      });
  }

  /* ================= CATEGORIES ================= */

  setActive(category: string): void {
    this.isSearchMode = false;
    this.searchTerm = '';
    this.currentPage = 1;
    this.activeCategory = category;
    this.filterMoviesByCategory(category);
  }

  filterMoviesByCategory(category: string): void {
    switch (category) {
      case 'Top Rated':
        this.loadTopRatedMovies(this.currentPage);
        break;
      case 'Popular':
        this.loadPopularMovies(this.currentPage);
        break;
      case 'Trending':
        this.loadTrendingMovies(this.currentPage);
        break;
      case 'Now Playing':
        this.loadNowPlayingMovies(this.currentPage);
        break;
    }
  }

  /* ================= LOADERS ================= */

  loadGenres(): void {
    this._movieService.getGenres().subscribe((res: any) => {
      this.genres = res.genres ?? [];
    });
  }

  loadTopRatedMovies(page: number): void {
    this._movieService.getTopRated(page).subscribe((res:any) => {
      this.movies = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadPopularMovies(page: number): void {
    this._movieService.getPopular(page).subscribe((res:any) => {
      this.movies = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadTrendingMovies(page: number): void {
    this._movieService.getTrendingMovies(page).subscribe(res => {
      this.movies = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadNowPlayingMovies(page: number): void {
    this._movieService.getNowPlaying(page).subscribe(res => {
      this.movies = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadMovies(): void {
    this._movieService
      .getDiscoverMovies(this.selectedGenre, this.selectedYear, this.currentPage)
      .subscribe(res => {
        this.movies = res.results;
        this.totalPages = res.total_pages;
      });
  }

  /* ================= FILTERS ================= */

  onFilterChange(): void {
    this.currentPage = 1;

    if (this.isSearchMode) {
      this.fetchSearchResults();
    } else {
      this.filterMoviesByCategory(this.activeCategory);
    }
  }

  selectGenre(id: string, name: string = 'All Categories'): void {
    this.selectedGenre = id;
    this.selectedGenreName = name;
    this.onFilterChange();
  }

  selectYear(year: string = 'All Years'): void {
    this.selectedYear = year;
    this.onFilterChange();
  }

  applySearchFilters(): void {
    this.movies = this.allResults
      .filter(movie =>
        this.selectedGenre
          ? movie.genre_ids.includes(+this.selectedGenre)
          : true
      )
      .filter(movie =>
        this.selectedYear
          ? movie.release_date?.startsWith(this.selectedYear)
          : true
      );
  }

  /* ================= PAGINATION ================= */

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.refreshData();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.refreshData();
    }
  }

  refreshData(): void {
    if (this.isSearchMode) {
      this.fetchSearchResults();
    } else if (this.selectedGenre || this.selectedYear) {
      this.loadMovies();
    } else {
      this.filterMoviesByCategory(this.activeCategory);
    }
  }

  /* ================= UI ================= */

  onImageError(event: any): void {
    event.target.src = '/imgs/warning-8908707_1280.png';
  }
}
// export class Movies implements OnInit {

//   movies: Movie[] = [];
//   genres: any[] = [];
//   allResults: any[] = [];
//   years = Array.from({ length: 80 }, (_, i) => 2026 - i);
//   searchTerm = '';
//   selectedGenre = '';
//   selectedGenreName='';
//   selectedYear = '';
//   currentPage = 1;
//   totalPages = 1;
//   searchSubject: Subject<string> = new Subject();
//   private _movieService = inject(MovieService);

//   categories = ['Top Rated', 'Popular', 'Trending', 'Now Playing'];
//   activeCategory = this.categories[0];

//   ngOnInit(): void {
//     this.loadGenres();
//     this.loadTopRatedMovies(this.currentPage);

//     this.searchSubject
//       .pipe(debounceTime(500))
//       .subscribe((term) => {
//         this.runSearch(term);
//       });

//     this.filterMoviesByCategory(this.activeCategory);

//   }

//   onSearch() {
//     this.searchSubject.next(this.searchTerm);
//   }

//   runSearch(query: string) {
//     if (query.trim()) {
//       this._movieService.getSearchMovies(query, this.currentPage).subscribe((res: any) => {
//         this.allResults = res.results;
//         this.totalPages = res.total_pages;
//         this.applySearchFilters();
//       });
//     } else {
//       this.currentPage = 1;
//       this.filterMoviesByCategory(this.activeCategory);
//     }
//   }

//   setActive(category: string) {
//     this.activeCategory = category;
//     this.currentPage = 1;
//     this.filterMoviesByCategory(category);
//   }

//   filterMoviesByCategory(category: string) {
//     switch (category) {
//       case 'Top Rated':
//         this.loadTopRatedMovies(this.currentPage);
//         break;

//       case 'Popular':
//         this.loadPopularMovies(this.currentPage);
//         break;

//       case 'Trending':
//         this.loadTrendingMovies(this.currentPage);
//         break;

//       case 'Now Playing':
//         this.loadNowPlayingMovies(this.currentPage);
//         break;

//       default:
//         this.loadTopRatedMovies(this.currentPage);
//         break;
//     }
//   };

//   loadMovies() {
//     this._movieService
//       .getDiscoverMovies(this.selectedGenre, this.selectedYear, this.currentPage)
//       .subscribe((res: any) => {
//         this.movies = res.results;
//         this.totalPages = res.total_pages;
//       });
//   };

//   loadPopularMovies(page: number) {
//     this._movieService.getPopular(page).subscribe({
//       next: (res: any) => {
//         this.movies = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => {
//         console.error('Error loading Popular movies:', err)
//       },
//     })
//   };

//   loadTrendingMovies(page: number) {
//     this._movieService.getTrendingMovies(page).subscribe({
//       next: (res: any) => {
//         this.movies = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => {
//         console.error('Error loading Trending movies :', err)
//       },
//     })
//   };

//   loadNowPlayingMovies(page: number) {
//     this._movieService.getNowPlaying(page).subscribe({
//       next: (res: any) => {
//         this.movies = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => {
//         console.error('Error loading Now-playing movies :', err)
//       },
//     })
//   };

//   loadTopRatedMovies(page: number) {
//     this._movieService.getTopRated(page).subscribe({
//       next: (res: any) => {
//         this.movies = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => {
//         console.error('Error loading Top-rated movies :', err)
//       },
//     })
//   };

//   loadGenres() {
//     this._movieService.getGenres().subscribe((res: any) => {
//       this.genres = res.genres;
//     });
//   };

//   onFilterChange() {
//     this.currentPage = 1;
//     if (this.searchTerm.trim()) {
      
//       this.applySearchFilters();
//     } else {
//       this.filterMoviesByCategory(this.activeCategory);
//     }
//   }

//   selectGenre(id: string, name: string = 'All Categories') {
//     this.selectedGenre = id;
//     this.selectedGenreName = name;
//     this.onFilterChange();
//   }

//   selectYear(year: string = 'All Years') {
//     this.selectedYear = year;
//     this.onFilterChange();
//   }

//   applySearchFilters() {
//     this.movies = this.allResults
//       .filter(movie =>
//         this.selectedGenre ? movie.genre_ids.includes(+this.selectedGenre) : true
//       )
//       .filter(movie =>
//         this.selectedYear ? movie.release_date?.startsWith(this.selectedYear) : true
//       );

//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//       this.refreshData();
//     }
//   };

//   prevPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//       this.refreshData();
//     }
//   };

//   refreshData(): void {
//     if (this.searchTerm.trim()) {
//       this.onSearch();
//     } else if (this.selectedGenre || this.selectedYear) {
//       this.loadMovies();
//     } else {
//       this.filterMoviesByCategory(this.activeCategory);
//     }
//   };

//   onImageError(event: any): void {
//     event.target.src = "/imgs/warning-8908707_1280.png";
//   };

// }
