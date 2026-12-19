import { Component } from '@angular/core';
import { CardButton } from '../card-button/card-button';

@Component({
  selector: 'app-card',
  imports: [CardButton],
  templateUrl: './card.html',
  styleUrl: './card.css',
})

export class Card {}
