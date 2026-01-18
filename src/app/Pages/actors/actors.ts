import { Component, inject, OnInit } from '@angular/core';
import { ActorService } from '../../Core/Services/actor';
import { FormsModule } from '@angular/forms';
import { debounceTime, Subject } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-actors',
  imports: [FormsModule],
  templateUrl: './actors.html',
  styleUrl: './actors.scss',
})
export class Actors implements OnInit {

  searchTerm: string = '';
  actors: any[] = [];

  currentPage = 1;
  totalPages = 1;

  isSearchMode = false;

  searchSubject: Subject<string> = new Subject();

  private actorService = inject(ActorService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadTrendingActors(this.currentPage);

    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe(term => this.runSearch(term));
  }

  /* ================= SEARCH ================= */

  onSearch(): void {
    this.searchSubject.next(this.searchTerm);
  }

  runSearch(query: string): void {
    this.searchTerm = query;

    if (query.trim()) {
      this.isSearchMode = true;
      this.currentPage = 1;
      this.fetchSearchResults();
    } else {
      this.isSearchMode = false;
      this.currentPage = 1;
      this.loadTrendingActors(this.currentPage);
    }
  }

  fetchSearchResults(): void {
    this.actorService
      .searchActor(this.searchTerm, this.currentPage)
      .subscribe((res: any) => {
        this.actors = res.results;
        this.totalPages = res.total_pages;
      });
  }

  /* ================= TRENDING ================= */

  loadTrendingActors(page: number): void {
    this.actorService.gettrendingActors(page).subscribe({
      next: (res: any) => {
        this.actors = res.results;
        this.totalPages = res.total_pages;
      }
    });
  }

  /* ================= PAGINATION ================= */

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.refreshData();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.refreshData();
    }
  }

  refreshData(): void {
    if (this.isSearchMode) {
      this.fetchSearchResults();
    } else {
      this.loadTrendingActors(this.currentPage);
    }
  }

  /* ================= UI ================= */

  showActorDetails(actorId: number): void {
    this.actorService.getActorDetails(actorId);
    this.router.navigate(['actor-details', actorId]);
  }

  onImageError(event: any): void {
    event.target.src = '/imgs/warning-8908707_1280.png';
  }
}
// export class Actors implements OnInit{
  
//   searchTerm:string ="";
//   actors:any[] = [];
//   currentPage:number = 1;
//   totalPages:number = 1;
//   searchSubject: Subject<string> = new Subject();
  
//   private actorService = inject(ActorService);
//   private router = inject(Router);

//   ngOnInit(): void {
//     this.loadTrendingActors(this.currentPage);
//     this.searchSubject
//           .pipe(debounceTime(500))
//           .subscribe((term) => {
//             this.runSearch(term);
//           });
//   };

//   loadTrendingActors(page:number){
//     this.actorService.gettrendingActors(page).subscribe({
//       next:(res:any) =>{
//         this.actors = res.results;
//         this.totalPages = res.total_pages;
//       }
//     })
//   };

//   runSearch(query: string) {
//     if (query.trim()) {
//       this.actorService.searchActor(query, this.currentPage).subscribe((res: any) => {
//         this.actors = res.results;
//         this.totalPages = res.total_pages;
//         this.currentPage = 1;

//       });
//     } else {
//       this.loadTrendingActors(this.currentPage);
//     }
//   };

//   onSearch() {
//     this.searchSubject.next(this.searchTerm);
//   };

//   showActorDetails(actorId:number){
//     this.actorService.getActorDetails(actorId);
//     this.router.navigate(['actor-details',actorId]);
//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//       this.refreshData();
//     }
//   };

//   prevPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//       this.refreshData();
//     }
//   };

//   refreshData(): void {
//     if (this.searchTerm.trim()) {
//       this.onSearch();
//     } else{
//       this.loadTrendingActors(this.currentPage);
//     } 
//   };

//    onImageError(event: any): void {
//     event.target.src = "/imgs/warning-8908707_1280.png";
//   };
// }
