import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { Formulario } from "./components/formulario/formulario";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Formulario, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = "Angel Cardenas";
  edad = 21;

  saludar() {
    this.title = "Usted tiene "+this.edad;
    this.edad += 1;
  }
}
