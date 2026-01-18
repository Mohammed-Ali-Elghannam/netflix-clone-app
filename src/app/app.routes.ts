import { Routes } from '@angular/router';
import { authGuard } from './Core/Guards/auth-guard';


export const routes: Routes = [

        {
                path:"",
                redirectTo:"home",
                pathMatch:"full"
        },
        {
                path:"login",
                loadComponent:() => import('./Pages/login/login').then(m => m.Login)
        },
        {
                path:"home",
                loadComponent:() => import('./Pages/home/home').then(m => m.Home),
                //canActivate:[authGuard]
        },
        {
                path:"movies",
                loadComponent:() => import('./Pages/movies/movies').then(m => m.Movies),
                //canActivate:[authGuard]
        },
        {
                path:'movie-details/:id',
                loadComponent:() => import('./Pages/movie-details/movie-details').then(m => m.MovieDetails),
                //canActivate:[authGuard]
        },
        {
                path:"tv-shows",
                loadComponent:() => import('./Pages/tv-shows/tv-shows').then(m => m.TvShows),
                //canActivate:[authGuard]
        },
        {
                path:'tvshow-details/:id',
                loadComponent:() => import('./Pages/tv-show-details/tv-show-details').then(m => m.TvShowDetails),
                //canActivate:[authGuard]
        },
        {
                path:'actors',
                loadComponent:() => import('./Pages/actors/actors').then(m => m.Actors),
                //canActivate:[authGuard]
        },
        {
                path:'actor-details/:id',
                loadComponent:() => import('./Pages/actor-details/actor-details').then(m => m.ActorDetails),
                //canActivate:[authGuard]
        }, 
        {
                path:"**",
                loadComponent:() => import('./Pages/not-found/not-found').then(m=> m.NotFound)
               
        },
];
