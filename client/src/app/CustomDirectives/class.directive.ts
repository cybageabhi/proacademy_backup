import { Directive, ElementRef, Renderer2, Input } from '@angular/core';

@Directive({
  selector: '[appClass]'
})
export class ClassDirective {

  constructor(private element:ElementRef,private renderer:Renderer2) {console.log("constructor") }

  @Input() set appClass(value:Object){
    console.log("hello")
    let entries=Object.entries(value);
    for(let item of entries){
      console.log("hellosdfas"+item[1])
      let [className,Condition]=item;
      console.log(Condition)
      if(Condition) 
        {
          console.log("we are inside")
          this.renderer.addClass(this.element.nativeElement,className);
        } 
    }
  }
}






















