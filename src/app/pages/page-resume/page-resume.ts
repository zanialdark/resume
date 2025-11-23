import { Component } from '@angular/core';
import { Info } from './components/info/info';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { About } from './components/about/about';
import { Banner } from './components/banner/banner';
import { MenuComponent } from './components/menu/menu';
import { Hobbies } from './components/hobbies/hobbies';

@Component({
  selector: 'app-page-resume',
  standalone: true,
  imports: [Info, Skills, Projects, About, Banner, MenuComponent, Hobbies],
  templateUrl: './page-resume.html',
  styleUrl: './page-resume.css',
})
export class PageResume {

}
