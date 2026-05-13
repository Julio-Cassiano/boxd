import { Component, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PersonService } from '../../core/services/person.service';
import { Subject, takeUntil, switchMap, forkJoin, catchError, of } from 'rxjs';
import { Movie, PersonDetails as PersonDetailsModel, TvShow } from '../../core/models/tmdb.models';
import { MovieService } from '../../core/services/movie.service';

@Component({
  selector: 'app-person-details',
  imports: [],
  templateUrl: './person-details.component.html',
  styleUrl: './person-details.component.css',
})
export class PersonDetailsComponent {

  private destroy$ = new Subject<void>();
  isLoading = signal(true);
  person = signal<PersonDetailsModel | null>(null);

    knownFor = computed(() => {
    const credits = this.person()?.combined_credits?.cast || [];
    
    return credits
      .filter(item => 'poster_path' in item && item.poster_path)
      .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
      .map(item => {
        const media = item as Movie | TvShow;
        const isMovie = 'title' in media;

        return {
          ...media,
          displayName: isMovie ? media.title : (media as TvShow).name,
         
          displayOriginalName: isMovie ? media.original_title : (media as TvShow).original_name,

          fullImageUrl: this.movieService.getImageUrl(media.poster_path!, 'w500')
        };
      });
  });


  mappedPerson = computed(() => {
    const profileUrl = this.person()?.profile_path || ''
    return {
      ...this.person(),
      profileUrl: this.movieService.getImageUrl(profileUrl, 'w500')
    }
  })
  
  constructor(
    private route: ActivatedRoute,
    private personService: PersonService,
    private movieService: MovieService
  ){}

  ngOnInit(): void {
    this.route.params
      .pipe(
        takeUntil(this.destroy$),
        switchMap((params) => {
          const id = Number(params['id']);
          this.isLoading.set(true);

          const personDetailsReq = this.personService.getPersonDetails(id);
          
          return forkJoin({
            person: personDetailsReq.pipe(catchError(() => of(null as any)))
          });
        })
      ).subscribe({
        next: ({person}) => {
          this.person.set(person);
          this.isLoading.set(false);
        },
        error: () => this.isLoading.set(false),
      })
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
 
}
