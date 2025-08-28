import { Component } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-unsubscribe',
  templateUrl: './unsubscribe.component.html',
  styleUrl: './unsubscribe.component.css'
})
export class UnsubscribeComponent {
    counter=interval(1000);
    unsubscribe;
    data:any[]=[];

    onsubscribe(){
      this.unsubscribe=this.counter.subscribe((data)=>{
        this.data.push(data);
      })
    }
    onunsubscribe(){
      this.unsubscribe.unsubscribe();
    }
}
