import { ChangeDetectionStrategy, Component, input } from '@angular/core';


interface IMatchEventOption {
  id: number;
  name: string;
  key: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
enum IMatchEventSource {
  "PLAYER" = "PLAYER",
  "ADMIN" = "ADMIN"
}
interface IMatchEvent {
  id: number;
  name: string;
  key: string;
  icons: string | null;
  source_type: IMatchEventSource | null;
  weight: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  options: IMatchEventOption[];
}

@Component({
  selector: 'app-event-types',
  imports: [],
  templateUrl: './event-types.component.html',
  styleUrl: './event-types.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventTypesComponent {
  selectedEvent = input.required<IMatchEvent | undefined>();

}
