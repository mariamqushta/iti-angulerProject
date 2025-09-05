import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-architecture',
  imports: [],
  templateUrl: './architecture.html',
  styleUrl: './architecture.css'
})
export class Architecture {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Architecture","text":"Suzanne Saroff’s meticulously arranged photographs alter perceptions","img":"5b48d4b28d2f84340af39762_image-9.jpg","link2":"Reta Torphy"},
    ]
}
}
