import { Directive, ElementRef, Input, Renderer2, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appIf]'
})
export class IfDirective {

  //here we need the access of dom element which we need to add or remove 
  //we need the place where we want to add the dom element

  constructor(private view:TemplateRef<any>,private template:ViewContainerRef) { }
  //angular wrap the div on which *ngif is applied into ng-template tag so the div element refrence is assigned to the templateref variable and the ng-template refrence is assigned to the viewcontainerref 

  @Input() set appIf(condition){
      if(condition){
          this.template.createEmbeddedView(this.view);
      }
      else{
        this.template.clear()
      }
  }
}
 