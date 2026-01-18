import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../Core/Services/login';
import { Header } from "../../Components/header/header";
import { MovieCategory } from "../../Components/movie-category/movie-category";
import { MovieService } from '../../Core/Services/movie';
import { Movie, MovieDetail } from '../../Core/Models/movie';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TvShow } from '../../Core/Models/tv-show';
import { TvShowService } from '../../Core/Services/tv-show';
import { TvShowCategory } from "../../Components/tv-show-category/tv-show-category";

@Component({
  selector: 'app-home',
  imports: [MovieCategory, TvShowCategory],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  IMAGE_BASE: string = 'https://image.tmdb.org/t/p/w500/';

  currentPage: number = 1;
  popularMovies: Movie[] = [];
  topRatedMovies: Movie[] = [];
  nowPlayingMovies: Movie[] = [];

  popularTvShows: TvShow[] = [];
  topRatedTvShows: TvShow[] = [];
  trendingTvShows: TvShow[] = [];
  nowPlayingTvShows: TvShow[] = [];

  upComingMovies: Movie[] = [];
  bannerMovieVideoKey!: string;
  bannerMovie?: Movie;
  bannerMovieUrl!: SafeResourceUrl;

  private _movieService = inject(MovieService);
  private _tvService = inject(TvShowService);
  private _sanitizer = inject(DomSanitizer);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadAllData();
  };

  loadAllData() {
    this.getPopularMovies();
    this.getTopRatedMovies();
    this.getNowPlayingMovies();
    this.getUpcomingMovies();
    this.loadTrendingTvShows();
    this.loadPopularTvShows();
    this.loadTopRatedTvShows();
    this.loadNowPlayingTvShows();
  };

  getPopularMovies() {
    this._movieService.getPopular(this.currentPage).subscribe({
      next: (res: any) => {
        this.popularMovies = res.results;
      }
    })
  };

  getTopRatedMovies() {
    this._movieService.getTopRated(this.currentPage).subscribe({
      next: (res: any) => {
        this.topRatedMovies = res.results;
      }
    });
  };

  getNowPlayingMovies() {
    this._movieService.getNowPlaying(this.currentPage).subscribe({
      next: (res: any) => {
        this.nowPlayingMovies = res.results;
        this.bannerMovie = this.nowPlayingMovies[1];
        this.getbannerVideo(this.bannerMovie.id);
      }
    });
  };

  getUpcomingMovies() {
    this._movieService.getUpComing(this.currentPage).subscribe({
      next: (res: any) => {
        this.upComingMovies = res.results;
      }
    });
  };

  getbannerVideo(movieId: number) {
    this._movieService.getMovieVideo(movieId).subscribe({
      next: (res: any) => {
        this.bannerMovieVideoKey = res.results[0].key;
        this.bannerMovieUrl = this._sanitizer.bypassSecurityTrustResourceUrl(
          `https://www.youtube.com/embed/${this.bannerMovieVideoKey}?autoplay=1&mute=1&showinfo=0&controls=0&loop=1`
        );
      }
    })
  };

  goToMovie(id: number) {
    this.router.navigate(['/movie-details', id])
  };

  loadTopRatedTvShows(): void {
    this._tvService.getTopRated().subscribe({
      next: (res: any) => {
        this.topRatedTvShows = res.results;
      },
      error: (err) => console.error('Error loading top rated TV shows:', err),
    });
  };

  loadPopularTvShows(): void {
    this._tvService.getPopular().subscribe({
      next: (res: any) => {
        this.popularTvShows = res.results;
      },
      error: (err) => console.error('Error loading popular TV shows:', err),
    });
  };

  loadTrendingTvShows(): void {
    this._tvService.getTrending().subscribe({
      next: (res: any) => {
        this.trendingTvShows = res.results;
      },
      error: (err) => console.error('Error loading trending TV shows:', err),
    });
  };

  loadNowPlayingTvShows() {
    this._tvService.getNowPlaying().subscribe({
      next: (res: any) => {
        this.nowPlayingTvShows = res.results;
      },
      error: (err) => console.error('Error loading Now-Playing TV Shows:', err),
    });
  };

  onImageError(event: any): void {
    event.target.src = "/imgs/warning-8908707_1280.png";
  };

}
