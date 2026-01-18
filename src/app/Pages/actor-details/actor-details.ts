import { Component, inject, OnInit } from '@angular/core';
import { ActorService } from '../../Core/Services/actor';
import { ActivatedRoute, Router } from '@angular/router';
import { Actor } from '../../Core/Models/actor';
import {DecimalPipe,DatePipe}from "@angular/common";


@Component({
  selector: 'app-actor-details',
  imports: [DecimalPipe,DatePipe],
  templateUrl: './actor-details.html',
  styleUrl: './actor-details.scss',
})
export class ActorDetails implements OnInit {

  knownFor:any[]=[];
  crew:any[] = [];
  actorDetails!: Actor;
  IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
  private _actorService = inject(ActorService);
  private activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const actorId = params['id'];
      this.loadActorDetails(actorId);
      this.loadActorCredits(actorId);
    });

  };
  loadActorDetails(id: number) {
    this._actorService.getActorDetails(id).subscribe({
      next: (res: any) => {
        this.actorDetails = res;   
      }
    });
  };

  loadActorCredits(id:number) {
    this._actorService.getActorCredits(id).subscribe({
      next:(res:any)=>{
        this.knownFor = res.cast.sort((a: any, b: any) => b.popularity - a.popularity);
        this.crew = res.crew;
      }
    })
  };

  goToItem(item: any) {
    const route = item.media_type === 'tv' ? '/tvshow-details' : '/movie-details';
    this.router.navigate([route, item.id]);
  };

  onImageError(event: any) {
    event.target.src = "/imgs/warning-8908707_1280.png";
  }

}
