import { Component, signal } from '@angular/core';
import { Header } from './shared/header/header';
import { Footer } from "./shared/footer/footer";
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home, Header,Footer ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('page');
}
