import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MeuComponente } from "./meu-componente/meu-componente";
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [FormsModule, MeuComponente]
})
export class App {
  title = '';

  trataClick() {
    if(this.title.length <= 0){
      this.title = 'World';
    }
    else {
      this.title = '';      
    }
  }

}
