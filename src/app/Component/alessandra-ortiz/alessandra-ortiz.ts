import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-alessandra-ortiz',
  imports: [],
  templateUrl: './alessandra-ortiz.html',
  styleUrl: './alessandra-ortiz.css'
})
export class AlessandraOrtiz {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Photography","text":"Helmut Lang celebrates taxi drivers worldwide in latest campaign","img":"5b48e52333b04e520247608a_image-14.jpg","link2":"Alessandra Ortiz"},
      {"id":2,"link":"Graphic Design","text":"Need a guide to LA’s graphic design scene? Shoplifters’ new issue has got your back","img":"5b47310949f3e1fdefa251cd_image-1.jpg","link2":"Alessandra Ortiz"},

    ]

}
}