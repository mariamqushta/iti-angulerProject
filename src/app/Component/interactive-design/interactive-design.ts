import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-interactive-design',
  imports: [],
  templateUrl: './interactive-design.html',
  styleUrl: './interactive-design.css'
})
export class InteractiveDesign {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Interactive Design","text":"London-based Yinka Ilori’s storytelling furniture","img":"5b48e3149918eadd57ae153d_image-11.jpg","link2":"Annie Lueilwitz"},
      {"id":2,"link":"Interactive Design","text":"Rudy Guedj’s design work sits between “figurative motives and their abstracted representations","img":"5b47322876d89cde905d9ed7_image-7-p-1080.jpeg","link2":"Simeon Peterson"},
      {"id":3,"link":"Interactive Design","text":"How Alex Prager made the world stop and stare","img":"5b4731bb49f3e1eb1ea25217_image-6-p-800.jpeg","link2":"Michal Legros"},
    ]
}
}