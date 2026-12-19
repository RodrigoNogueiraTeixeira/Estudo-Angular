import { Component, signal } from '@angular/core';
import { Card } from './card/card';
import { CardRoxo } from './card-roxo/card-roxo';

@Component({
 selector: 'app-root',
  imports: [CardRoxo, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project-components');
}
