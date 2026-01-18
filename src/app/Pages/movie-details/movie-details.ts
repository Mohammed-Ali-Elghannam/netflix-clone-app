import { Component, inject } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router } from '@angular/router';
import { MovieService } from '../../Core/Services/movie';
import { Observable } from 'rxjs';
import { Movie, MovieDetail } from '../../Core/Models/movie';
import { DecimalPipe, CurrencyPipe } from "@angular/common";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MovieCategory } from "../../Components/movie-category/movie-category";
import { API_ENDPOINTS } from '../../Core/Constants/api-endpoints';


@Component({
  selector: 'app-movie-details',
  imports: [DecimalPipe, CurrencyPipe, MovieCategory],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.scss',
})
export class MovieDetails {

  director: any;
  movieCast: any[] = [];
  similarMovies!: Movie[];
  recommendedMovies!: Movie[];
  movieDetails!: MovieDetail;
  MovieVideoKey!: string;
  MovieUrl!: SafeResourceUrl;
  actorProfileImageUrl = API_ENDPOINTS.ACTORPROFILEIMAGEURL;
  movieMainPosterUrl = API_ENDPOINTS.MAINPOSTERURL;
  moviePosterUrl = API_ENDPOINTS.POSTERURL;
  noImage = 'assets/no-image.png';

  private activatedRoute = inject(ActivatedRoute);
  private _movieService = inject(MovieService);
  private router = inject(Router);
  private _sanitizer = inject(DomSanitizer);

  ngOnInit() {
    this.activatedRoute.params.subscribe(params => {
      const movieId = params['id'];
      this.getMovieDetails(movieId);
    });
  }


  getMovieDetails(movieId: number) {
    this._movieService.getMovieDetails(movieId).subscribe({
      next: (res: MovieDetail) => {
        this.movieDetails = res;
        this.getMovieActors(movieId);
        this.getMovieVideo(movieId);
        this.getSimilarMovies(movieId);
        this.getRecomendatedMovies(movieId);
      }
    });
  };

  getMovieActors(movieId: number) {
    this._movieService.getActors(movieId).subscribe({
      next: (res: any) => {
        this.movieCast = res.cast.slice(0, 10);
        this.director = res.crew.find((member: any) => member.job === 'Director');
        this.movieCast.push(this.director);
      }
    });
  };

  getMovieVideo(movieId: number) {
    this._movieService.getMovieVideo(movieId).subscribe({
      next: (res: any) => {
        this.MovieVideoKey = res.results[0].key;
        this.MovieUrl = this._sanitizer.bypassSecurityTrustResourceUrl(
          API_ENDPOINTS.YOUTUBEVIDEOS+this.MovieVideoKey
        );
      }
    })
  };

  getRecomendatedMovies(movieId: number) {
    this._movieService.getRecommendedMovies(movieId).subscribe({
      next: (res: any) => {
        this.recommendedMovies = res.results;
      }
    })
  };

  getSimilarMovies(movieId: number) {
    this._movieService.getSimilarMovies(movieId).subscribe({
      next: (res: any) => {
        this.similarMovies = res.results;
      }
    })
  }

  getActorId(actorId: number) {
    this.router.navigate(['/actor-details', actorId])
  };

  onImageError(event: any): void {
    event.target.src = "/imgs/warning-8908707_1280.png";
  };
}
