import { Component, Input } from '@angular/core';
import { MovieCard } from '../movie-card/movie-card';
import { Movie } from '../../Core/Models/movie';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-category',
  imports: [MovieCard, CommonModule, CarouselModule,],
  templateUrl: './movie-category.html',
  styleUrl: './movie-category.scss',
})
export class MovieCategory {

  @Input() title = "";
  @Input() movieList: Movie[] = [];
  @Input() titleClass = '';

  carouselOptions: OwlOptions = {
    loop: true,
    margin: 15,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    navText:["<",">"],
    responsive: {
      0: { items: 2 },
      480: { items: 3 },
      768: { items: 4 },
      992: { items: 6 },
      1200: { items: 8 },
    }
  };
}