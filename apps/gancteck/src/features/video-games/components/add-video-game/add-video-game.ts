import { Component, input, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { VideoGame } from '../../models/video-game';

@Component({
  selector: 'app-add-video-game',
  imports: [FormsModule],
  templateUrl: './add-video-game.html',
  styleUrl: './add-video-game.css'
})
export class AddVideoGame {

  videoGame: VideoGame = {
    id: 0,
    label: '',
    year: 0,
  };
  myForm = viewChild<NgForm>('myForm');

  addGame() {
    console.log('addGame');
    console.log(this.myForm()?.control.get('label')?.value);
    console.log(this.myForm()?.controls['year']?.value);
  }
}
