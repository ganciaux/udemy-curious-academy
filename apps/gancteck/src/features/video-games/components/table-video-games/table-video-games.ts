import { Component, output } from '@angular/core';
import { input } from '@angular/core';
import { VideoGames } from '../../models/video-game';
@Component({
  selector: 'app-table-video-games',
  imports: [],
  templateUrl: './table-video-games.html',
  styleUrl: './table-video-games.css'
})

export class TableVideoGames {
  list= input.required<VideoGames>();
  deleteGame = output<number>();
  title = input.required<string>();
  
  deleteGameCurrent(id: number) {
    this.deleteGame.emit(id);
  }
}
