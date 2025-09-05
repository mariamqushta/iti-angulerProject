import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-simeon-brekke',
  imports: [],
  templateUrl: './simeon-brekke.html',
  styleUrl: './simeon-brekke.css'
})
export class SimeonBrekke {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Graphic Design","text":"Anonymous Israeli art collective Broken Fingaz direct music video for U2 and Beck","img":"5b48de54b9f372bd1c21ab80_image-10.jpg","link2":"Simeon Brekke"},
       {"id":2,"link":"Animation","text":"New platform Holdframe offers animators’ full project files for others to download and explore","img":"5b47318976d89c75685d9e4f_image-5-p-1080.jpeg","link2":"Simeon Brekke"},
    ]

}
}
