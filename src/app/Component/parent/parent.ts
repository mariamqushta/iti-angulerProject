import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';
import { FormsModule } from '@angular/forms';
import { Cart } from '../cart/cart';

@Component({
  selector: 'app-parent',
  imports: [FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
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
        {"id":8,"link":"Interactive Design","text":"Rudy Guedj’s design work sits between “figurative motives and their abstracted representations","img":"5b47322876d89cde905d9ed7_image-7-p-1080.jpeg","link2":"Simeon Peterson"},
        {"id":9,"link":"Interactive Design","text":"How Alex Prager made the world stop and stare","img":"5b4731bb49f3e1eb1ea25217_image-6-p-800.jpeg","link2":"Michal Legros"},
        {"id":10,"link":"Animation","text":"New platform Holdframe offers animators’ full project files for others to download and explore","img":"5b47318976d89c75685d9e4f_image-5-p-1080.jpeg","link2":"Simeon Brekke"},
        {"id":11,"link":"Miscellaneous","text":"No balls, all books: it’s July Things!","img":"5b473165731aa1da7ba64db7_image-4-p-1080.jpeg","link2":"Rosanna Ondricka"},
        {"id":12,"link":"Illustration","text":"M&C Saatchi and Fontsmith collaborate on font collection for House of St Barnabas","img":"5b47313c49f3e112b8a251e3_image-3.jpg","link2":"Annie Lueilwitz"},
        {"id":13,"link":"Photography","text":"Fred Rowson directs film for Years and Years","img":"5b473124a0981400825a6a48_image-2.jpg","link2":"Coby Gottlieb"},
        {"id":14,"link":"Graphic Design","text":"Need a guide to LA’s graphic design scene? Shoplifters’ new issue has got your back","img":"5b47310949f3e1fdefa251cd_image-1.jpg","link2":"Alessandra Ortiz"},
        {"id":15,"link":"Graphic Design","text":"A Brief History of the FIFA World Cup Logo","img":"5b472cc1731aa11ef4a6482f_image_large.jpg","link2":"Clem Onojeghuo"},
    ]
  
  
    }
  
  
  

}
