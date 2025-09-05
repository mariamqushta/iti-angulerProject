import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-product-design',
  imports: [],
  templateUrl: './product-design.html',
  styleUrl: './product-design.css'
})
export class ProductDesign {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
     
    ]
}
}
