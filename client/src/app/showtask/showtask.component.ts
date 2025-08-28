import { Component,OnInit } from '@angular/core';
import { TaskServiceTsService } from '../services/task-service.ts.service';

@Component({
  selector: 'app-showtask',
  templateUrl: './showtask.component.html',
  styleUrl: './showtask.component.css'
})
export class ShowtaskComponent {
   tasks=['task1','task2','task3']
   constructor(private taskService:TaskServiceTsService){

   }
  ngOnInit(){
    this.taskService.createTask.subscribe({
      next:(response)=>{
        this.tasks.push(response)
      },error(){
        console.log("error")
      }
    })
  }
}
