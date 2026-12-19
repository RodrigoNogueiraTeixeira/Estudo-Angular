import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './card/card';
import { CardRoxo } from './card-roxo/card-roxo';

@Component({
 selector: 'app-root',
  imports: [RouterOutlet, CardRoxo, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project-components');
}
