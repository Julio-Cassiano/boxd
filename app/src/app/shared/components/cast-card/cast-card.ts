import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CastMember } from '../../../core/models/tmdb.models';
import { RouterModule } from '@angular/router';

export interface MappedCastMember extends CastMember {
  profileUrl: string;
}

@Component({
  selector: 'app-cast-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cast-card.html',
  styleUrl: './cast-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CastCard {
  @Input({ required: true }) actor!: MappedCastMember;

  get detailsPerson(): string[] {
    return ['/search/actor', String(this.actor.id)];
  }
  
}
