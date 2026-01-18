import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TvShowService } from '../../Core/Services/tv-show';
import { Genre, TvShow } from '../../Core/Models/tv-show';
import { TvshowCard } from "../../Components/tvshow-card/tvshow-card";
import { debounceTime, Subject } from 'rxjs';


@Component({
  selector: 'app-tv-shows',
  imports: [CommonModule, FormsModule, TvshowCard],
  templateUrl: './tv-shows.html',
  styleUrl: './tv-shows.scss',
})export class TvShows implements OnInit {

  tvShows: TvShow[] = [];
  allResults: TvShow[] = [];
  genres: Genre[] = [];
  years: string[] = Array.from({ length: 80 }, (_, i) => (2026 - i).toString());

  searchTerm = '';
  selectedGenreName = '';
  selectedGenre = '';
  selectedYear = '';

  currentPage = 1;
  totalPages = 1;

  isSearchMode = false;

  searchSubject: Subject<string> = new Subject();

  private _tvService = inject(TvShowService);

  categories = ['Top Rated', 'Popular', 'Trending', 'Now Playing'];
  activeCategory = this.categories[0];

  ngOnInit(): void {
    this.loadGenres();
    this.loadTopRatedTvShows();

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
      this.filterTvShowsByCategory(this.activeCategory);
    }
  }

  fetchSearchResults(): void {
    this._tvService
      .getSearchTvShows(this.searchTerm, this.currentPage)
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
    this.filterTvShowsByCategory(category);
  }

  filterTvShowsByCategory(category: string): void {
    switch (category) {
      case 'Top Rated':
        this.loadTopRatedTvShows();
        break;
      case 'Popular':
        this.loadPopularTvShows();
        break;
      case 'Trending':
        this.loadTrendingTvShows();
        break;
      case 'Now Playing':
        this.loadNowPlayingTvShows();
        break;
    }
  }

  /* ================= LOADERS ================= */

  loadGenres(): void {
    this._tvService.getGenres().subscribe({
      next: res => this.genres = res.genres ?? [],
      error: err => console.error(err)
    });
  }

  loadTopRatedTvShows(): void {
    this._tvService.getTopRated(this.currentPage).subscribe((res:any) => {
      this.tvShows = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadPopularTvShows(): void {
    this._tvService.getPopular(this.currentPage).subscribe((res:any) => {
      this.tvShows = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadTrendingTvShows(): void {
    this._tvService.getTrending(this.currentPage).subscribe((res:any) => {
      this.tvShows = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadNowPlayingTvShows(): void {
    this._tvService.getNowPlaying(this.currentPage).subscribe((res:any) => {
      this.tvShows = res.results;
      this.totalPages = res.total_pages;
    });
  }

  loadTvShows(): void {
    this._tvService
      .getDiscoverTvShows(this.selectedGenre, this.selectedYear, this.currentPage)
      .subscribe(res => {
        this.tvShows = res.results;
        this.totalPages = res.total_pages;
      });
  }

  /* ================= FILTERS ================= */

  onFilterChange(): void {
    this.currentPage = 1;

    if (this.isSearchMode) {
      this.fetchSearchResults();
    } else {
      this.filterTvShowsByCategory(this.activeCategory);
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
    const genreId = Number(this.selectedGenre);

    this.tvShows = this.allResults
      .filter(tv => genreId ? tv.genre_ids.includes(genreId) : true)
      .filter(tv =>
        this.selectedYear
          ? tv.first_air_date?.startsWith(this.selectedYear)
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
      this.loadTvShows();
    } else {
      this.filterTvShowsByCategory(this.activeCategory);
    }
  }

  /* ================= UI ================= */

  onImageError(event: any): void {
    event.target.src = '/imgs/warning-8908707_1280.png';
  }
}
// export class TvShows implements OnInit {

//   tvShows: TvShow[] = [];
//   allResults: TvShow[] = [];
//   genres: Genre[] = [];
//   years: string[] = Array.from({ length: 80 }, (_, i) => (2026 - i).toString());
//   searchTerm = '';
//   selectedGenreName = '';
//   selectedGenre = '';
//   selectedYear = '';
//   currentPage = 1;
//   totalPages = 1;
//   searchSubject: Subject<string> = new Subject();

//   private _tvService = inject(TvShowService);

//   categories = ['Top Rated', 'Popular', 'Trending', 'Now Playing'];
//   activeCategory = this.categories[0];

//   ngOnInit(): void {
//     this.loadData()
//   };

//   loadData() {
//     this.loadGenres();
//     this.loadTopRatedTvShows();

//     this.searchSubject
//       .pipe(debounceTime(500))
//       .subscribe((term) => {
//         this.runSearch(term);
//       });
//     this.filterTvShowsByCategory(this.activeCategory);
//   }


//   onSearch() {
//     this.searchSubject.next(this.searchTerm);
//   }

//   runSearch(query: string) {
//     if (query.trim()) {
//       this._tvService.getSearchTvShows(query,this.currentPage).subscribe((res: any) => {
//         this.allResults = res.results;
//         this.totalPages = res.total_pages;
//         this.applySearchFilters();
//       });
//     } else {
//       this.currentPage=1;
//       this.filterTvShowsByCategory(this.activeCategory);
//     }
//   }

//   setActive(category: string) {
//     this.activeCategory = category;
//     this.currentPage = 1;
//     this.filterTvShowsByCategory(category);
//   }

//   filterTvShowsByCategory(category: string) {
//     switch (category) {
//       case 'Top Rated':
//         this.loadTopRatedTvShows();
//         break;

//       case 'Popular':
//         this.loadPopularTvShows();
//         break;

//       case 'Trending':
//         this.loadTrendingTvShows();
//         break;

//       case 'Now Playing':
//         this.loadNowPlayingTvShows();
//         break;

//       default:
//         this.loadTopRatedTvShows();
//         break;
//     }
//   };

//   loadGenres(): void {
//     this._tvService.getGenres().subscribe({
//       next: (res) => (this.genres = res.genres ?? []),
//       error: (err) => console.error('Failed to load genres:', err),
//     });
//   }

//   loadTopRatedTvShows(): void {
//     this._tvService.getTopRated(this.currentPage).subscribe({
//       next: (res: any) => {
//         this.searchTerm ='';
//         this.tvShows = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => console.error('Error loading top rated TV shows:', err),
//     });
//   };

//   loadPopularTvShows(): void {
//     this._tvService.getPopular(this.currentPage).subscribe({
//       next: (res: any) => {
//         this.searchTerm ='';
//         this.tvShows = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => console.error('Error loading top rated TV shows:', err),
//     });
//   };

//   loadTrendingTvShows(): void {
//     this.searchTerm ='';
//     this._tvService.getTrending(this.currentPage).subscribe({
//       next: (res: any) => {
//         this.tvShows = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => console.error('Error loading top rated TV shows:', err),
//     });
//   };

//   loadNowPlayingTvShows(): void {
//     this.searchTerm ='';
//     this._tvService.getNowPlaying(this.currentPage).subscribe({
//       next: (res: any) => {
//         this.tvShows = res.results;
//         this.totalPages = res.total_pages;
//       },
//       error: (err) => console.error('Error loading now playing TV shows:', err),
//     });
//   };

//   loadTvShows(): void {
//     this._tvService
//       .getDiscoverTvShows(this.selectedGenre, this.selectedYear, this.currentPage)
//       .subscribe({
//         next: (res: any) => {
//           this.tvShows = res.results;
//           this.totalPages = res.total_pages;
//         },
//         error: (err) => console.error('Error loading TV shows:', err),
//       });
//   }

//   onFilterChange(): void {
//     this.currentPage = 1;

//     if (this.searchTerm.trim()) {
//       this.applySearchFilters();
//     } else {
//       this.filterTvShowsByCategory(this.activeCategory);
//     }
//   }

//   selectGenre(id: string, name: string = 'All Categories') {
//     this.selectedGenre = id;
//     this.selectedGenreName = name;
//     this.onFilterChange();
//   }

//   selectYear( year: string = 'All Years'){
//     this.selectedYear = year;
//     this.onFilterChange();
//   }

//   applySearchFilters(): void {
//     const genreId = Number(this.selectedGenre);
//     this.tvShows = this.allResults
//       .filter((tv) => (genreId ? tv.genre_ids.includes(genreId) : true))
//       .filter((tv) =>
//         this.selectedYear ? tv.first_air_date?.startsWith(this.selectedYear) : true
//       );
//   }

//   nextPage(): void {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//       this.refreshData();
//     }
//   }

//   prevPage(): void {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//       this.refreshData();
//     }
//   }

//   refreshData(): void {
//     if (this.searchTerm.trim()) {
//       this.onSearch();
//     } else if (this.selectedGenre || this.selectedYear) {
//       this.loadTvShows();
//     } else {
//       this.filterTvShowsByCategory(this.activeCategory);
//     }
//   };

//   onImageError(event: any): void {
//     event.target.src = "/imgs/warning-8908707_1280.png";
//   };

// }
