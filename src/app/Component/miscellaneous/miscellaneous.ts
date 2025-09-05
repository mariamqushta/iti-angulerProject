import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-miscellaneous',
  imports: [],
  templateUrl: './miscellaneous.html',
  styleUrl: './miscellaneous.css'
})
export class Miscellaneous {
    productlist:Iproduct[];
  
    constructor(){
  
      this.productlist=[
        {"id":1,"link":"Miscellaneous","text":"No balls, all books: it’s July Things!","img":"5b473165731aa1da7ba64db7_image-4-p-1080.jpeg","link2":"Rosanna Ondricka"},

      ]
}
}
