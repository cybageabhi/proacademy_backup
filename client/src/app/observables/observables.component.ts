import { Component, ElementRef, ViewChild } from '@angular/core';
import { subscribe } from 'diagnostics_channel';
import { Observable, filter, from, fromEvent, of } from 'rxjs';
import { map } from 'rxjs';

@Component({
  selector: 'app-observables',
  templateUrl: './observables.component.html',
  styleUrl: './observables.component.css'
})
export class ObservablesComponent {

  counts:any[]=[];
  // it is the observable and the subscriber is the argument ie.the all subscribers
  // myobservable=new Observable((subscriber)=>{
    //next is the function which the observable will emit and the observer will subscribe to the observale will listen to the events
   
  //   setTimeout(()=>{ subscriber.next(1);},1000)
  //   setTimeout(()=>{ subscriber.next(2);},2000)
  //   setTimeout(()=>{ subscriber.next(3);},3000)
  //   // setTimeout(()=>{ subscriber.error();},4000)   
  //   setTimeout(()=>{ subscriber.next(4);},4000)
  //   setTimeout(()=>{ subscriber.next(5);},5000)
  //   setTimeout(()=>{ subscriber.complete();},3000)

  // })
  // array1:any[]=[1,2,3,4,5]
  //   array2:any[]=['a','b','c']
  // myobservable=of(this.array1,this.array2,1,2,3)
  myobservable=from([1,2,3,4]);
  transformedobs=this.myobservable.pipe(map((val)=>{
    return val*10;
  }),filter((val:any)=>{return val%4===0}))
  
  // filterobs=this.transformedobs.pipe(filter((val)=>{
  //   return val%4===0;
  // }))

  //it is observer and the callback function which we are passing is the handler
  //we can have three callback function ie.next,error ,completion 


  // show(){
  //   this.myobservable.subscribe((val:any)=>{
  //     this.counts.push(val);
  //   },
  // (err)=>{
  //   alert("we got some error")
  // },
  // ()=>{
  //   alert("task done");
  //   console.log("we are done")
  // })
  // }

  show(){
    // the data from the observable will be emitted when we will subscribe to the observable 
    this.transformedobs.subscribe({
      next:(val:any)=>{  
        this.counts.push(val);
      },
      error(err){
        alert("we got some error")
      },
      complete(){
         alert("task done");
      }
    })
  }

  myobs;
  @ViewChild ('createbtn') createbtn:ElementRef;

  // buttonclicked(){
  //   let count=0
  //   this.myobs=fromEvent(this.createbtn.nativeElement,'click').subscribe((data)=>{
  //     console.log(data);
  //    this.showitem(++count)
  //   });
  // 

  // ngAfterViewInit(){
  //   this.buttonclicked();
  // }

  // showitem(val){
  //   let div=document.createElement('div');
  //   div.innerText='Item'+val;
  //   document.getElementById('container').appendChild(div);
  // }
  
}