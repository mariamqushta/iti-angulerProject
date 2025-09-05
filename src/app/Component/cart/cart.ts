import { Component, Input, OnChanges, output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';
import { ICategury } from '../../Interface/icategury';
import { Box } from '../../Directives/box';
import { CurrencyPipe, DatePipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [Box,CurrencyPipe,JsonPipe,DatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart  {
  productlist:Iproduct[];
  constructor(){

    this.productlist=[
      {"id":0,"link":"Illustration","text":"Japan House opens in mountainside to foster peak creativity.","img":"5b48e5a3c57559300cd83d22_image-15.jpg","link2":"Reta Torphy"},
      {"id":1,"link":"Photography","text":"Helmut Lang celebrates taxi drivers worldwide in latest campaign","img":"5b48e52333b04e520247608a_image-14.jpg","link2":"Alessandra Ortiz"},
      {"id":2,"link":"Photography","text":"Bowlcut launch a new summer collection that pays homage to “UK legends","img":"5b48e443b9f372cb2a21aea7_image-13.jpg","link2":"Rosanna Ondricka"},
      {"id":3,"link":"Photography","text":"Thousands of previously unseen photographs by Andy Warhol will be made public this Autumn","img":"5b48e3a5c575599d9ad83c1b_image-12.jpg","link2":"Annie Lueilwitz"},
      {"id":4,"link":"Interactive Design","text":"London-based Yinka Ilori’s storytelling furniture","img":"5b48e3149918eadd57ae153d_image-11.jpg","link2":"Annie Lueilwitz"},
      {"id":5,"link":"Graphic Design","text":"Anonymous  collective Broken Fingaz direct music video for U2 and Beck","img":"5b48de54b9f372bd1c21ab80_image-10.jpg","link2":"Simeon Brekke"},
      {"id":6,"link":"Architecture","text":"Suzanne Saroff’s meticulously arranged photographs alter perceptions","img":"5b48d4b28d2f84340af39762_image-9.jpg","link2":"Reta Torphy"},
      {"id":7,"link":"Graphic Design","text":"Anu Ambasna’s playful illustrations celebrate club culture, brown bodies and perfect paunches","img":"5b48d429b9d114110eb233dd_image-8.jpg","link2":"Leo Bartell"},
      
    ]


  }



}
