import { Component, Input,AfterViewInit, viewChild, ViewChild, ElementRef,AfterContentInit, ContentChild } from '@angular/core';
import { ElementFlags } from 'typescript';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.css'
})
export class DemoComponent implements AfterViewInit{
  @Input() message:string;
  @ViewChild ('temp') tempContent:ElementRef;
  @ContentChild ('para') paraContent:ElementRef;
  constructor(){}

  ngDoCheck(){
    console.log("WE ARE calling ngdocheck "+this.paraContent)
  }

  ngAfterContentInit(){
    console.log("we are calling ngafterocontentinit ",this.paraContent);
  }

  ngAfterContentChecked(){
    console.log("we are calling the hook ngaftercontentchecked ",this.tempContent+" "+this.paraContent);
  }

  ngAfterViewInit(){
    console.log("we are calling the hook ngafterviewinit ",this.tempContent);
  }

  ngAfterViewChecked(){
    console.log("we are call viewcheck from the demo component");
  }
  ngOnDestroy(){
    console.log("we are calling the on destroy hook")
  }
}
