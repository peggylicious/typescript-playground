

export interface IPlayerEvents {
  name: string;
  key: string;
  types: string[]
}

export interface IMatchEventOption {
  id: number;
  name: string;
  key: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}
export enum IMatchEventSource {
  "PLAYER" = "PLAYER",
  "ADMIN" = "ADMIN"
}
export interface IMatchEvent {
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


export interface GameData {
  event: string;
  outcome: string;
  x: number;
  y: number;
  mins: string;
  secs: string;
  area: string;
  event_type_option_id?: number;
  event_type_id?: number;
  match_event_time?: Date;
  player_id?: number | null;
  position_id?: number | null;
  submitted: boolean;
  playerName: string;
}
