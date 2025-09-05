import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-graphic-design',
  imports: [],
  templateUrl: './graphic-design.html',
  styleUrl: './graphic-design.css'
})
export class GraphicDesign {

    productlist:Iproduct[];
  
    constructor(){
  
      this.productlist=[
        {"id":1,"link":"Graphic Design","text":"Anonymous Israeli art collective Broken Fingaz direct music video for U2 and Beck","img":"5b48de54b9f372bd1c21ab80_image-10.jpg","link2":"Simeon Brekke"},
        {"id":2,"link":"Graphic Design","text":"Anu Ambasna’s playful illustrations celebrate club culture, brown bodies and perfect paunches","img":"5b48d429b9d114110eb233dd_image-8.jpg","link2":"Leo Bartell"},
        {"id":3,"link":"Graphic Design","text":"Need a guide to LA’s graphic design scene? Shoplifters’ new issue has got your back","img":"5b47310949f3e1fdefa251cd_image-1.jpg","link2":"Alessandra Ortiz"},
        {"id":4,"link":"Graphic Design","text":"A Brief History of the FIFA World Cup Logo","img":"5b472cc1731aa11ef4a6482f_image_large.jpg","link2":"Clem Onojeghuo"},
  
      ]
}
}
