import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-annie-lueilwitz',
  imports: [],
  templateUrl: './annie-lueilwitz.html',
  styleUrl: './annie-lueilwitz.css'
})
export class AnnieLueilwitz {
    productlist:Iproduct[];
  
    constructor(){
  
      this.productlist=[
        {"id":1,"link":"Photography","text":"Thousands of previously unseen photographs by Andy Warhol will be made public this Autumn","img":"5b48e3a5c575599d9ad83c1b_image-12 (1).jpg","link2":"Annie Lueilwitz"},
        {"id":2,"link":"Interactive Design","text":"London-based Yinka Ilori’s storytelling furniture","img":"5b48e3149918eadd57ae153d_image-11.jpg","link2":"Annie Lueilwitz"},
        {"id":3,"link":"Illustration","text":"M&C Saatchi and Fontsmith collaborate on font collection for House of St Barnabas","img":"5b47313c49f3e112b8a251e3_image-3.jpg","link2":"Annie Lueilwitz"},
      ]
}
}
