import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Overview } from './overview/overview'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Overview],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('where-is-my-money-app');
}
