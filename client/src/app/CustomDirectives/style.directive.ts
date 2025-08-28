import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appStyle]'
})
export class StyleDirective {

  constructor(private element:ElementRef,private renderer:Renderer2) { }

  @Input() set appStyle(value:Object){
    let items=Object.entries(value);
    console.log("we have the items "+items);
    for( let item of items){
      console.log("we have "+item) 
      let [propety,values]=item;
      this.renderer.setStyle(this.element.nativeElement,propety,values);
    }
  }
}
