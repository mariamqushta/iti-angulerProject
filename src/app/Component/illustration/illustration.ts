import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-illustration',
  imports: [],
  templateUrl: './illustration.html',
  styleUrl: './illustration.css'
})
export class Illustration {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Illustration","text":"Japan House opens in mountainside to foster peak creativity.","img":"5b48e5a3c57559300cd83d22_image-15.jpg","link2":"Reta Torphy"},
      {"id":2,"link":"Illustration","text":"M&C Saatchi and Fontsmith collaborate on font collection for House of St Barnabas","img":"5b47313c49f3e112b8a251e3_image-3.jpg","link2":"Annie Lueilwitz"},

    ]
}
}