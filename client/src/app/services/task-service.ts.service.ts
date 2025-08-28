import { EventEmitter, Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceTsService {

  constructor() { }


  // createTask:EventEmitter<string>=new EventEmitter<string>();
  createTask=new Subject<string>();
  // this is subject which will emit string 

  oncreateTask(value:string){
    // this.createTask.emit(value)
    this.createTask.next(value); 
  }
}
