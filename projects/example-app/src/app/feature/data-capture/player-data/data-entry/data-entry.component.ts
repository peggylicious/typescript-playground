import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IMatchEvent } from '../../../../core/models/match-events';
import {EventTypesComponent} from '../../../../ui/components/event-types/event-types.component';

@Component({
  selector: 'app-data-entry',
  imports: [
    EventTypesComponent
  ],
  templateUrl: './data-entry.component.html',
  styleUrl: './data-entry.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DataEntryComponent {
  selectedEvent: IMatchEvent | null = null;

}
