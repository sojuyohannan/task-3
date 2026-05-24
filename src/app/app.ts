import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { Accordion } from './component/accordion/accordion';
import { Card } from './component/card/card';

@Component({
  selector: 'app-root',
  imports: [Navbar, RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prjct2');
}
