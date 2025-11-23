import { Component, ElementRef, Renderer2, ViewChild } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {

  @ViewChild('submenu') submenu!: ElementRef;
  @ViewChild('showBtn') showBtn!: ElementRef;

  constructor(private renderer: Renderer2) {}

  toggleMenu() {
    const sub = this.submenu.nativeElement;
    const btn = this.showBtn.nativeElement;

    const isOpen = sub.classList.contains('show');

    // submenu toggle
    this.renderer[isOpen ? 'removeClass' : 'addClass'](sub, 'show');

    // show_menu toggle
    this.renderer[isOpen ? 'removeClass' : 'addClass'](btn, 'show');
  }

  hideMenu() {
    const sub = this.submenu.nativeElement;
    const btn = this.showBtn.nativeElement;

    // force hide submenu
    this.renderer.removeClass(sub, 'show');

    // force show the show_menu button
    this.renderer.removeClass(btn, 'show');
  }
}
