import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-coby-gottlieb',
  imports: [],
  templateUrl: './coby-gottlieb.html',
  styleUrl: './coby-gottlieb.css'
})
export class CobyGottlieb {
   productlist:Iproduct[];
  constructor(){

    this.productlist=[
        {"id":1,"link":"Photography","text":"Fred Rowson directs film for Years and Years","img":"5b473124a0981400825a6a48_image-2.jpg","link2":"Coby Gottlieb"},
      
    ]


  }
}
