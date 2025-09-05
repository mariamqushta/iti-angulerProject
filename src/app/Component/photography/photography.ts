import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-photography',
  imports: [],
  templateUrl: './photography.html',
  styleUrl: './photography.css'
})
export class Photography {


    productlist:Iproduct[];
  
    constructor(){
  
      this.productlist=[
        {"id":1,"link":"Photography","text":"Helmut Lang celebrates taxi drivers worldwide in latest campaign","img":"5b48e52333b04e520247608a_image-14.jpg","link2":"Alessandra Ortiz"},
        {"id":2,"link":"Photography","text":"Bowlcut launch a new summer collection that pays homage to “UK legends","img":"5b48e443b9f372cb2a21aea7_image-13 (1).jpg","link2":"Rosanna Ondricka"},
        {"id":3,"link":"Photography","text":"Thousands of previously unseen photographs by Andy Warhol will be made public this Autumn","img":"5b48e3a5c575599d9ad83c1b_image-12 (1).jpg","link2":"Annie Lueilwitz"},
        {"id":4,"link":"Photography","text":"Fred Rowson directs film for Years and Years","img":"5b473124a0981400825a6a48_image-2.jpg","link2":"Coby Gottlieb"},
  
      ]
}
}