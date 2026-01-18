import { Component, inject, Input } from '@angular/core';
import { Movie } from '../../Core/Models/movie';
import { Router} from '@angular/router';
import {DecimalPipe,DatePipe} from "@angular/common"


@Component({
  selector: 'app-movie-card',
  imports: [DecimalPipe,DatePipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.scss',
})
export class MovieCard {

  @Input() movie! :Movie ;
  IMAGE_BASE :string = 'https://image.tmdb.org/t/p/w500/';

  private router = inject(Router);

  getMovieId(movieId:number){
        this.router.navigate(['/movie-details', movieId]);
  };

  onImageError(event: any) {
    event.target.src = "/imgs/warning-8908707_1280.png";
  };

}
