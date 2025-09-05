import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-animation',
  imports: [],
  templateUrl: './animation.html',
  styleUrl: './animation.css'
})
export class Animation {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Animation","text":"New platform Holdframe offers animators’ full project files for others to download and explore","img":"5b47318976d89c75685d9e4f_image-5-p-1080.jpeg","link2":"Simeon Brekke"},
    ]
  }
}
