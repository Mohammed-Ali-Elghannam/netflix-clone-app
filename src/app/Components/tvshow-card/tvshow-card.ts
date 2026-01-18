import { Component, inject, Input } from '@angular/core';
import { TvShow } from '../../Core/Models/tv-show';
import { Router } from '@angular/router';
import {DecimalPipe , DatePipe} from "@angular/common"

@Component({
  selector: 'app-tvshow-card',
  imports: [DecimalPipe,DatePipe],
  templateUrl: './tvshow-card.html',
  styleUrl: './tvshow-card.scss',
})
export class TvshowCard {

  private router = inject(Router);
  @Input() tv!: TvShow;
  readonly IMAGE_BASE = 'https://image.tmdb.org/t/p/w500/';
  
  getTvShowId(tvShowId: number) {
    this.router.navigate(['/tvshow-details', tvShowId]);
  };

  onImageError(event: any) {
    event.target.src = "/imgs/warning-8908707_1280.png";
  };

}
