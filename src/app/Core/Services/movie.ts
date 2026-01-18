import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { MovieDetail } from '../Models/movie';
import { environment } from '../../../environment/environment';
import { API_ENDPOINTS } from '../Constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  //baseUrl: string = environment.apiBaseUrl+API_ENDPOINTS.PERSONSURL;

  private accessToken: string = environment.accessToken;
  private apiKey: string = environment.apiKey;

  private baseUrl: string = environment.apiBaseUrl + API_ENDPOINTS.MOVIESURL;
  private topRatedUrl: string = this.baseUrl + API_ENDPOINTS.TOPRATEDURL;
  private popularMoviesUrl: string = this.baseUrl + API_ENDPOINTS.POPULARURL;
  private nowPlayingUrl: string = this.baseUrl + API_ENDPOINTS.NOWPLAYINGMOVIESURL;
  private upComingUrl: string = this.baseUrl + API_ENDPOINTS.UPCOMINGURL;
  private trendingUrl: string = environment.apiBaseUrl + API_ENDPOINTS.TRENDINGMOVIESURL;

  // private baseUrl: string = 'https://api.themoviedb.org/3/movie';
  // private topRatedUrl: string = `${this.baseUrl}/top_rated?language=en-US&page=`;
  // private popularMoviesUrl: string = `${this.baseUrl}/popular?language=en-US&page=`;
  // private nowPlayingUrl: string = `${this.baseUrl}/now_playing?language=en-US&page=`;
  // private upComingUrl: string = `${this.baseUrl}/upcoming?language=en-US&page=`;
  // private trendingUrl: string = "https://api.themoviedb.org/3/trending/movie/day?language=en-US&page=";
  private httpClient = inject(HttpClient);
  private cache = new Map<string, any>();

  headers = {
    'Authorization': `Bearer ${this.accessToken}`,
    'accept': 'application/json',
  }

  getCached(key: string, request$: Observable<any>) {
    if (!this.cache.has(key)) {
      this.cache.set(key, request$.pipe(shareReplay(1)));
    }
    return this.cache.get(key);
  }

  getPopular(page: number = 1) {
    return this.httpClient.get(`${this.popularMoviesUrl}${page}`, {
      headers: this.headers
    })
  };

  getTopRated(page: number = 1) {
    return this.httpClient.get(`${this.topRatedUrl}${page}`, {
      headers: this.headers
    })
  };

  getNowPlaying(page: number = 1): Observable<any> {
    return this.httpClient.get<any>(`${this.nowPlayingUrl}${page}`, {
      headers: this.headers
    })
  };

  getTrendingMovies(page: number = 1): Observable<any> {
    return this.httpClient.get<any>(`${this.trendingUrl}${page}`, {
      headers: this.headers
    })
  };

  getUpComing(page: number = 1) {
    return this.httpClient.get(`${this.upComingUrl}${page}`, {
      headers: this.headers
    })
  };

  getMovieVideo(movieId: number) {
    return this.httpClient.get(`${this.baseUrl}/${movieId}/${API_ENDPOINTS.VIDEOSURL}`, {
      headers: this.headers
    })
  };

  getMovieDetails(movieId: number): Observable<MovieDetail> {
    return this.httpClient.get<MovieDetail>(`${this.baseUrl}/${movieId}?language=en-US`, {
      headers: this.headers
    })
  };

  getActors(movieId: number) {
    return this.httpClient.get(`${this.baseUrl}/${movieId}/${API_ENDPOINTS.ACTORSURL}`, {
      headers: this.headers
    })
  };

  getSimilarMovies(movieId: number) {
    return this.httpClient.get(`${this.baseUrl}/${movieId}/${API_ENDPOINTS.SIMILARURL}`, {
      headers: this.headers
    })
  };

  getRecommendedMovies(movieId: number) {
    return this.httpClient.get(`${this.baseUrl}/${movieId}/${API_ENDPOINTS.RECOMMENDATIONSURL}`, {
      headers: this.headers
    })
  };

  getCategoryMovies(category: string, page: number = 1) {
    return this.httpClient.get(`${environment.apiBaseUrl}${API_ENDPOINTS.CATEGORIESURL}/${category}?page=${page}`, {
      headers: this.headers
    })
  };

  getSearchMovies(query: string, page: number = 1): Observable<any> {
    return this.httpClient.get(`${environment.apiBaseUrl}${API_ENDPOINTS.SEARCHMOVIEURL}`, {
      params: {
        api_key: this.apiKey,
        query,
        include_adult: false,
        language: 'en-US',
        page,
      },
    });
  }


  getDiscoverMovies(genre?: string, year?: string, page: number = 1): Observable<any> {
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('sort_by', 'popularity.desc')
      .set('language', 'en-US')
      .set('page', page);

    if (genre) params = params.set('with_genres', genre);
    if (year) params = params.set('primary_release_year', year);

    return this.httpClient.get(`${environment.apiBaseUrl}${API_ENDPOINTS.DISCOVERMOVIESURL}`, { params });
  };

  getGenres(): Observable<any> {
    return this.httpClient.get(`${environment.apiBaseUrl}${API_ENDPOINTS.MOVIEGENRESURL}`, {
      params: { api_key: this.apiKey, language: 'en-US' },
    });
  };

}
