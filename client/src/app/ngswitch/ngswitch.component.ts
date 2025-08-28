import { Component } from '@angular/core';

// test
@Component({
  selector: 'app-ngswitch',
  templateUrl: './ngswitch.component.html',
  styleUrl: './ngswitch.component.css'
})
export class NgswitchComponent {
tab:string="";
showme(value:string){
    this.tab=value;
}
}
