import { Component, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-page-home',
  imports: [RouterLink],
  standalone:true,
  templateUrl: './page-home.html',
  styleUrl: './page-home.css',
})
export class PageHome {
    img_profile =signal('assets/images/profile.jpg');
    img_logo =signal('assets/images/logo.png');
    font_btn = signal('SoftFont'); 
    font_lb = signal('Bold-font');   

}
