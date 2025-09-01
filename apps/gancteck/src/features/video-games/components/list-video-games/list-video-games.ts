import { Component } from '@angular/core';
import { VideoGames } from '../../models/video-game';
import { TableVideoGames } from '../table-video-games/table-video-games';
import { JsonPipe } from '@angular/common';
import { FiltersVideoGames } from '../filters-video-games/filters-video-games';

@Component({
  selector: 'app-list-video-games',
  imports: [TableVideoGames, JsonPipe, FiltersVideoGames],
  templateUrl: './list-video-games.html',
  styleUrl: './list-video-games.css',
})
export class ListVideoGames {
  list: VideoGames = [
    { id: 1, label: 'The Legend of Zelda', year: 1986 },
    { id: 2, label: 'Super Mario Bros.', year: 1985 },
    { id: 3, label: 'Metroid', year: 1986 },
  ];

  deleteGame(id: number) {
    console.log(id);
    this.list = this.list.filter((game) => game.id !== id);
  }
}
