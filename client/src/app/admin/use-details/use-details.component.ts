import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { subscribe } from 'diagnostics_channel';

@Component({
  selector: 'app-use-details',
  templateUrl: './use-details.component.html',
  styleUrl: './use-details.component.css'
})
export class UseDetailsComponent {
  SelectedUser:any;
  constructor(private userService:UserService){}
  ngOnInit(){
    // subscribing the event using the event name and receiving the data in the callback function 
    this.userService.OnClickedUserDetails.subscribe((data:any)=>{
      this.SelectedUser=data;
      console.log(this.SelectedUser)
    })
  }
}
