import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./Components/header/header";
import { Footer } from "./Components/footer/footer";
import { Spinner } from "./Components/spinner/spinner";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Spinner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'netflix-clone-app';
}
