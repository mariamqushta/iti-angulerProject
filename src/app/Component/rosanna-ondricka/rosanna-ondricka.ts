import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-rosanna-ondricka',
  imports: [],
  templateUrl: './rosanna-ondricka.html',
  styleUrl: './rosanna-ondricka.css'
})
export class RosannaOndricka {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Photography","text":"Bowlcut launch a new summer collection that pays homage to “UK legends","img":"5b48e443b9f372cb2a21aea7_image-13 (1).jpg","link2":"Rosanna Ondricka"},
      {"id":2,"link":"Miscellaneous","text":"No balls, all books: it’s July Things!","img":"5b473165731aa1da7ba64db7_image-4-p-1080.jpeg","link2":"Rosanna Ondricka"},
    ]

}
}
