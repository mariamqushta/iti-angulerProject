import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { Navebar } from './Component/navebar/navebar';
import { Footer } from './Component/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navebar, Footer, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('Demo2');
}