import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-reta-torphy',
  imports: [],
  templateUrl: './reta-torphy.html',
  styleUrl: './reta-torphy.css'
})
export class RetaTorphy {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Illustration","text":"Japan House opens in mountainside to foster peak creativity.","img":"5b48e5a3c57559300cd83d22_image-15.jpg","link2":"Reta Torphy"},
      {"id":2,"link":"Architecture","text":"Suzanne Saroff’s meticulously arranged photographs alter perceptions","img":"5b48d4b28d2f84340af39762_image-9.jpg","link2":"Reta Torphy"},

    ]
}
}
