import { Component, ViewChild ,AfterViewInit, ElementRef} from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  // searchedtext:string
  // toDestroy:boolean=false;
  // @ViewChild('searched') searchedInput:ElementRef;
  // ngOnInit(){
  //   console.log("ngonit for app is called ");
  // }
  // // ngAfterContentInit(){
  // //   console.log("ngaftercontentinit is called for the app component")
  // // }
  // // ngAfterViewInit(){
  // //   console.log("ngafterviewinit is called for app component");
  // // }
  // // ngAfterViewChecked(){
  // //   console.log("we are call viewcheck from the app component");
  // // }
  // assignText(){
  //   this.searchedtext=this.searchedInput.nativeElement.value;
  //   console.log("the value searched ",this.searchedtext)
  // }
  // showcomponent(){
  //   this.toDestroy=!this.toDestroy
  // }
  active:boolean=false;
  changetoggle(){
    this.active=!this.active;
  }
}
