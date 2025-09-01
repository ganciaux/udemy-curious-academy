import { Component } from '@angular/core';
import { ListVideoGames } from '../features/video-games/components/list-video-games/list-video-games';
import { AddVideoGame } from '../features/video-games/components/add-video-game/add-video-game';

@Component({
  imports: [ListVideoGames, AddVideoGame],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'gancteck';
}
