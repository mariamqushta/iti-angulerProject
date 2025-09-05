import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-clem-onojeghuo',
  imports: [],
  templateUrl: './clem-onojeghuo.html',
  styleUrl: './clem-onojeghuo.css'
})
export class ClemOnojeghuo {
   productlist:Iproduct[];
  constructor(){

    this.productlist=[
        {"id":1,"link":"Graphic Design","text":"A Brief History of the FIFA World Cup Logo","img":"5b472cc1731aa11ef4a6482f_image_large.jpg","link2":"Clem Onojeghuo"},
    ]


  }
}
