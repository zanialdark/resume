import { Component, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-hobbies',
  templateUrl: './hobbies.html',
  styleUrls: ['./hobbies.css']
})
export class Hobbies {


  constructor(private renderer: Renderer2) {}

toggle(event: Event) {
  const caseBox = (event.currentTarget as HTMLElement);

  const openBtn = caseBox.querySelector(".open") as HTMLElement;
  const closeBtn = caseBox.querySelector(".close") as HTMLElement;

  const isOpen = caseBox.classList.contains("case-open");

  if (isOpen) {
    caseBox.classList.remove("case-open");
    openBtn.style.display = "inline";
    closeBtn.style.display = "none";
  } else {
    caseBox.classList.add("case-open");
    openBtn.style.display = "none";
    closeBtn.style.display = "inline";
  }
}
}
