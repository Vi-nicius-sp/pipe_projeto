import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { PipeProjeto } from "./pipe-projeto/pipe-projeto";
// import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, PipeProjeto, /* RouterOutlet */],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipe-projeto');
}
