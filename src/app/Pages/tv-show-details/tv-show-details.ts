import { Spinner } from './../../Components/spinner/spinner';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TvShowService } from '../../Core/Services/tv-show';
import { TvShow, TvShowDetail } from '../../Core/Models/tv-show';
import { DecimalPipe, DatePipe } from "@angular/common";
import { TvshowCard } from "../../Components/tvshow-card/tvshow-card";
import { CarouselModule, OwlOptions } from "ngx-owl-carousel-o";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NotExpr } from '@angular/compiler';
import { TvShowCategory } from "../../Components/tv-show-category/tv-show-category";
import { NgxSpinnerService } from 'ngx-spinner';
import { API_ENDPOINTS } from '../../Core/Constants/api-endpoints';


@Component({
  selector: 'app-tv-show-details',
  imports: [DecimalPipe, CarouselModule, TvShowCategory],
  templateUrl: './tv-show-details.html',
  styleUrl: './tv-show-details.scss',
})
export class TvShowDetails implements OnInit {
  tvShow!: TvShowDetail;
  cast: any[] = [];
  director: any;
  similarShows: TvShow[] = [];
  recommendedShows: TvShow[] = [];
  TvVideoKey!: string;

  TvShowUrl!: SafeResourceUrl;
  actorProfileImageUrl = API_ENDPOINTS.ACTORPROFILEIMAGEURL;
  MainPosterUrl = API_ENDPOINTS.MAINPOSTERURL;
  PosterUrl = API_ENDPOINTS.POSTERURL;
  noImage = 'assets/no-image.png';

  carouselOptions: OwlOptions = {
    loop: true,
    margin: 15,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 2 },
      480: { items: 3 },
      768: { items: 4 },
      992: { items: 6 },
      1200: { items: 8 },
    }
  };



  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tvService = inject(TvShowService);
  private _sanitizer = inject(DomSanitizer);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const tvShowId = params['id'];
      this.getTvShowDetails(tvShowId);
    });
  };

  getTvShowDetails(id: number) {

    this.tvService.getDetails(id).subscribe({
      next: (res: TvShowDetail) => {
        this.tvShow = res;
        this.getTvVideo(id);
        this.getRecommendations(id);
        this.getSimilar(id);
        this.getTVActors(id);

      }
    });
  };

  getTvVideo(tvId: number) {
    this.tvService.getVideos(tvId).subscribe({
      next: (res: any) => {
        this.TvVideoKey = res.results[0].key;
        this.TvShowUrl = this._sanitizer.bypassSecurityTrustResourceUrl(
          API_ENDPOINTS.YOUTUBEVIDEOS + this.TvVideoKey
        );
      }
    })
  };

  getTVActors(tvId: number) {
    this.tvService.getActors(tvId).subscribe({
      next: (res: any) => {
        this.cast = res.cast.slice(0, 10);
        // this.director = res.crew.find((member: any) => member.job === 'Director');
        // this.cast.push(this.director);

      }
    });
  };

  goToShow(id: number): void {
    this.router.navigate(['/tvshow-details', id]);
  };

  getActorId(actorId: number) {
    this.router.navigate(['/actor-details', actorId])
  };

  onImageError(event: any): void {
    event.target.src = "/imgs/warning-8908707_1280.png";
  };

  getRecommendations(tvId: number) {
    this.tvService.getRecommendations(tvId).subscribe({
      next: (res: any) => {
        this.recommendedShows = res.results;
      }
    })
  };

  getSimilar(tvId: number) {
    this.tvService.getSimilar(tvId).subscribe({
      next: (res: any) => {
        this.similarShows = res.results;
      }
    })
  };
}
