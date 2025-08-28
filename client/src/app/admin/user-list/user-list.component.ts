import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
// import { User } from '../../models/User';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  constructor(private userService:UserService){

  }
  userList:any=this.userService.getallusers()

  Showuser(user:any){
    this.userService.ShowuserDetails(user);
  }

}
