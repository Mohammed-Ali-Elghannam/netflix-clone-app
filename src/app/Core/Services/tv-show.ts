import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TvShow, TvShowDetail } from '../Models/tv-show';
import { environment } from '../../../environment/environment';
import { API_ENDPOINTS } from '../Constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class TvShowService {

  //private readonly accessToken: string = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMjVhNDNiNGM4YjgwZjU5MTUxNGY2ZWNiMjBjZjZjZCIsIm5iZiI6MTc1NTIwNjkyOS44MDcwMDAyLCJzdWIiOiI2ODllNTUxMWEyODA4MzcxZDIxYTNmODkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.17gDbPmZ_8Kk7y8h_E2795rIyCOciNGMZqXujI9_Zjs'
  //private readonly apiKey: string = 'c25a43b4c8b80f591514f6ecb20cf6cd';

  private accessToken: string = environment.accessToken;
  private apiKey: string = environment.apiKey;

  private baseUrl: string = environment.apiBaseUrl;
  private tvUrl: string = this.baseUrl+API_ENDPOINTS.TVSHOWSURL;
  private topRatedUrl: string = this.tvUrl+API_ENDPOINTS.TOPRATEDURL;
  private popularUrl: string = this.tvUrl+API_ENDPOINTS.POPULARURL;
  private trendingUrl: string = this.baseUrl+API_ENDPOINTS.TRENDINGTVSHOWSURL;
  private nowplayingUrl: string = this.tvUrl+API_ENDPOINTS.NOWPLAYINGTVSHOWSURL;
  private searchUrl: string = this.baseUrl+API_ENDPOINTS.SEARCHTVSHOWSURL;
  private discoverUrl: string = this.baseUrl+API_ENDPOINTS.DISCOVERTVSHOWSURL;
  private genreUrl: string = this.baseUrl+API_ENDPOINTS.TVSHOWSGENRESURL;

  // private readonly tvUrl: string = `${this.baseUrl}/tv`;
  // private topRatedUrl: string = `${this.tvUrl}/top_rated?language=en-US&page=`;
  // private popularUrl: string = `${this.tvUrl}/popular?language=en-US&page=`;
  // private trendingUrl: string = `${this.baseUrl}/trending/tv/day?language=en-US&page=`;
  // private nowplayingUrl: string = `${this.tvUrl}/on_the_air?language=en-US&page=`;
  // private searchUrl: string = `${this.baseUrl}/search/tv`;
  // private discoverUrl: string = `${this.baseUrl}/discover/tv`;
  // private genreUrl: string = `${this.baseUrl}/genre/tv/list`;

  private readonly httpClient = inject(HttpClient);

  private readonly headers = new HttpHeaders({
    Authorization: `Bearer ${this.accessToken}`,
    Accept: 'application/json',
  });

  getTopRated(page: number = 1) {
    return this.httpClient.get(`${this.topRatedUrl}${page}`, {
      headers: this.headers
    })
  };

  getPopular(page: number = 1) {
    return this.httpClient.get(`${this.popularUrl}${page}`, {
      headers: this.headers
    })
  };

  getTrending(page: number = 1) {
    return this.httpClient.get(`${this.trendingUrl}${page}`, {
      headers: this.headers
    })
  };

  getNowPlaying(page: number = 1) {
    return this.httpClient.get(`${this.nowplayingUrl}${page}`, {
      headers: this.headers
    })
  };
  // -------------------------Get Tv-Shows ------------------  //
  // Search
  getSearchTvShows(query: string, page: number = 1): Observable<any> {
    return this.httpClient.get(this.searchUrl, {
      params: {
        api_key: this.apiKey,
        query,
        include_adult: false,
        language: 'en-US',
        page,
      },
    });
  };

  // Discover
  getDiscoverTvShows(genre?: string, year?: string, page: number = 1): Observable<any> {
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('sort_by', 'popularity.desc')
      .set('language', 'en-US')
      .set('page', page);

    if (genre) params = params.set('with_genres', genre);
    if (year) params = params.set('primary_release_year', year);

    return this.httpClient.get(this.discoverUrl, { params });
  };

  // Geners
  getGenres(): Observable<any> {
    return this.httpClient.get(this.genreUrl, {
      params: { api_key: this.apiKey, language: 'en-US' },
    });
  };

  //  -------------- Tv-Show Details page  -------------------
  getDetails(tvId: number): Observable<TvShowDetail> {
    return this.httpClient.get<TvShowDetail>(`${this.tvUrl}/${tvId}?language=en-US`, {
      headers: this.headers
    });
  };

  getVideos(tvId: number): Observable<any> {
    return this.httpClient.get(`${this.tvUrl}/${tvId}/${API_ENDPOINTS.VIDEOSURL}`, {
      headers: this.headers
    });
  };

  getSimilar(tvId: number): Observable<TvShow[]> {
    return this.httpClient.get<TvShow[]>(`${this.tvUrl}/${tvId}/${API_ENDPOINTS.SIMILARURL}`, {
      headers: this.headers
    });
  };

  getRecommendations(tvId: number): Observable<TvShow[]> {
    return this.httpClient.get<TvShow[]>(`${this.tvUrl}/${tvId}/${API_ENDPOINTS.RECOMMENDATIONSURL}`, {
      headers: this.headers
    });
  };

  getActors(tvId: number) {
    return this.httpClient.get(`${this.tvUrl}/${tvId}/${API_ENDPOINTS.ACTORSURL}`, {
      headers: this.headers
    })
  };


}
