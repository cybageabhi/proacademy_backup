import { Component ,OnInit} from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { ajax } from 'rxjs/ajax';

@Component({
  selector: 'app-subject',
  templateUrl: './subject.component.html',
  styleUrl: './subject.component.css'
})
export class SubjectComponent {

  ngOnInit(){
    // let obs=new Observable((observer)=>{
    //   observer.next(Math.random())
    // })

    // unicast:  for this observable we are receiving different values for the two observers ,cause observable will stream two different values for different subscribers


    //multicast: for subject there will be only one stream which will be passed to all the subscribers therefore all subcribers will receive the same value
    // let subject=new Subject();

    // subject.subscribe({
    //   next:(res)=>{
    //     console.log(res)
    //   }
    // })

    // subject.subscribe({
    //   next:(res)=>{
    //     console.log(res)
    //   }
    // })
    
    // subject.next(Math.random())
    //subject emitting the values to the subscribers

    // let subject =new Subject();   

    // let subject=new BehaviorSubject(200);
    //using behavior subject we can specify intial value for the subject which will be emitted if we not calling the next method
    
    // Ajax call  :ajax always return a observable
    // const data = ajax('https://randomuser.me/api/');

     // subscriber:1     
    //  data.subscribe((data)=>{
    //   console.log(data)
    // })
    //subscriber:2
    // data.subscribe((data)=>{
    //   console.log(data)
    // })


    //this is for subject 
    // subscriber:1     
    // subject.subscribe((data)=>{
    //   console.log(data)
    // })
    //subscriber:2
    // subject.subscribe((data)=>{
    //   console.log(data)
    // })


    // subject.next(28800)

    // after emitting the value we are again subscribing to the subject but now we are not emitting value so for it the intial value will be the last emitted value which is 28800

    //subscriber:3
    // subject.subscribe((data)=>{
    //   console.log(data)
    // })

    // for all three subscribers the ajax will make a new call to return the data  hence we will use the subject since it will emit same value to all the subscribers .hence only one ajax call will be made


    // subject.subscribe((res)=>{
    //   console.log(res);
    // })
    // subject.subscribe((res)=>{
    //   console.log(res);
    // })
    // subject.subscribe((res)=>{
    //   console.log(res);
    // })


    //here we are subscribing to the observable returned by the ajax and instead of passing the callback function to the subscribe method of the observable we are passing the subject ...what it will do that it will assign the value returned by the ajax request to the subject and we are subscribing to the subject so we are emitting same value to all the subscribers
  //  data.subscribe(subject)




   //replaysubject in angular

   let replaysubject=new ReplaySubject(2);
      // let replaysubject=new Subject();

   replaysubject.next(1);
   replaysubject.next(2);
   replaysubject.subscribe((data)=>{
    console.log("subscriber 1:"+data);
   })
   replaysubject.subscribe((data)=>{
    console.log("subscriber 2:"+data);
   })

    replaysubject.next(200)  
    replaysubject.next(201)

    replaysubject.subscribe((data)=>{
      console.log("subscriber 3:"+data);
     })
    replaysubject.next(202)
    // replaysubject.next(203)
  }
}
