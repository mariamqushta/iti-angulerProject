import { Component } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';

@Component({
  selector: 'app-leo-bartell',
  imports: [],
  templateUrl: './leo-bartell.html',
  styleUrl: './leo-bartell.css'
})
export class LeoBartell {
  productlist:Iproduct[];

  constructor(){

    this.productlist=[
      {"id":1,"link":"Graphic Design","text":"Anu Ambasna’s playful illustrations celebrate club culture, brown bodies and perfect paunches","img":"5b48d429b9d114110eb233dd_image-8.jpg","link2":"Leo Bartell"},
    ]
}
}
