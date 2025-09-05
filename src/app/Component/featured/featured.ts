import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-featured',
  imports: [],
  templateUrl: './featured.html',
  styleUrl: './featured.css'
})
export class Featured {
   productlist:Iproduct[];
  constructor(){

    this.productlist=[
        {"id":1,"link":"Graphic Design","text":"Need a guide to LA’s graphic design scene? Shoplifters’ new issue has got your back","img":"5b47310949f3e1fdefa251cd_image-1.jpg","link2":"Alessandra Ortiz"},
        {"id":2,"link":"Graphic Design","text":"A Brief History of the FIFA World Cup Logo","img":"5b472cc1731aa11ef4a6482f_image_large.jpg","link2":"Clem Onojeghuo"},
        {"id":3,"link":"Photography","text":"Fred Rowson directs film for Years and Years","img":"5b473124a0981400825a6a48_image-2.jpg","link2":"Coby Gottlieb"},
        {"id":4,"link":"Illustration","text":"M&C Saatchi and Fontsmith collaborate on font collection for House of St Barnabas","img":"5b47313c49f3e112b8a251e3_image-3.jpg","link2":"Annie Lueilwitz"},
    ]


  }

}
