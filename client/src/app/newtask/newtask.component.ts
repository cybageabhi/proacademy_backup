import { Component } from '@angular/core';
import { TaskServiceTsService } from '../services/task-service.ts.service';

@Component({
  selector: 'app-newtask',
  templateUrl: './newtask.component.html',
  styleUrl: './newtask.component.css'
})
export class NewtaskComponent {

  constructor(private taskService:TaskServiceTsService){

  }
  task:string;
  show(){
    // console.log(this.task)
    this.taskService.oncreateTask(this.task);
  }
}
