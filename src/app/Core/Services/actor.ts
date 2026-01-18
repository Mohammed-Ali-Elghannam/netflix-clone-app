import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { API_ENDPOINTS } from '../Constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class ActorService {

  private httpClient = inject(HttpClient);
  // baseUrl: string = "https://api.themoviedb.org/3/person";
  // searchUrl:string = 'https://api.themoviedb.org/3/search/person'
  // trendingUrl:string = "https://api.themoviedb.org/3/trending/person/day?language=en-US&page=";

  baseUrl: string = environment.apiBaseUrl+API_ENDPOINTS.PERSONSURL;
  searchUrl:string = environment.apiBaseUrl+API_ENDPOINTS.SEARCHPERSONSURL;
  trendingUrl:string = environment.apiBaseUrl+API_ENDPOINTS.TRENDINGPERSONSURL;
  private accessToken: string = environment.accessToken;
  private apiKey: string =environment.apiKey;

  headers = {
    'Authorization': `Bearer ${this.accessToken}`,
    'accept': 'application/json',
  };

  gettrendingActors(page:number =1):Observable<any>{
    return this.httpClient.get<any>(`${this.trendingUrl}${page}`,{
      headers:this.headers
    });
  };

  searchActor(query:string,page:number=1){
    return this.httpClient.get<any>(`${this.searchUrl}`,{
      params: {
        api_key: this.apiKey,
        query,
        include_adult: false,
        language: 'en-US',
        page,
      },
    })
  };

  getActorDetails(actorId: number):Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${actorId}`, {
      headers: this.headers
    })
  };

  getActorCredits(actorId:number):Observable<any>{
    return this.httpClient.get<any>(`${this.baseUrl}/${actorId}/${API_ENDPOINTS.ACTORCREDITSURL}`, {
      headers: this.headers
    })
  };
}
