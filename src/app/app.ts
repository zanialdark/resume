import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { PageHome } from "./pages/page-home/page-home";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, PageHome],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
