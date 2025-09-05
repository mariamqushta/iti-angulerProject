import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  element=["Animation",
"Architecture",
"Graphic Design",
"Illustration",
"Interactive Design",
"Miscellaneous",
"Photography",
"Product Design"]

element2=[
  {"title":"Information","text":["About","contact","terms"]},
  {"title":"follow us","text":["instagram","facebook","twitter"]},
  {"title":"Template","text":["Image License Info","Powered by Webflow"]}
]

}
