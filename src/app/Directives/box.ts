import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appBox]'
})
export class Box {

  constructor(private elementReference:ElementRef) { }

  @HostListener('mouseenter', ['$event'])
  onMouseEnter(ev: MouseEvent) {
    if (this.elementReference && this.elementReference.nativeElement) {
      this.elementReference.nativeElement.style.backgroundColor = 'yellow';
    }
  }

  @HostListener('mouseleave', ['$event'])
  onMouseLeave(ev: MouseEvent) {
    if (this.elementReference && this.elementReference.nativeElement) {
      this.elementReference.nativeElement.style.backgroundColor = 'red';
    }
  }

}
