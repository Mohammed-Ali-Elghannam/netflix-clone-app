import { Component, Input } from '@angular/core';
import { TvShow } from '../../Core/Models/tv-show';
import { OwlOptions, CarouselModule } from 'ngx-owl-carousel-o';
import { TvshowCard } from "../tvshow-card/tvshow-card";

@Component({
  selector: 'app-tv-show-category',
  imports: [TvshowCard, CarouselModule],
  templateUrl: './tv-show-category.html',
  styleUrl: './tv-show-category.scss',
})
export class TvShowCategory {

  @Input() title = "";
  @Input() tvList: TvShow[] = [];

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
