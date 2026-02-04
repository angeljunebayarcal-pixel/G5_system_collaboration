import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";
import { SignUp } from './sign-up/sign-up';


@Component({
  selector: 'app-root',
  imports: [Login, Login],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected readonly title = signal('boacrs-system');
}
