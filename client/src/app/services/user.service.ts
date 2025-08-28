import {User} from "../models/User";
import { Injectable } from '@angular/core';

import { EventEmitter } from '@angular/core';
@Injectable({
    providedIn: 'root'  //this is means we want to provide this service from app module. so we don't need to provide it there in provider array
  })
export class UserService{

    users:User[]=[
        new User('abhi','male','monthly','active'),
        new User('virat','male','yearly','active'),
        new User("david",'male','quantamly','active'),
    ];

getallusers(){
    return this.users;
}
createuser(name:string,gender:string,subType:string,status:string){
   let user=new User(name,gender,subType,status);
   this.users.push(user)
}



OnClickedUserDetails:EventEmitter<any>=new EventEmitter<any>();

ShowuserDetails(user:any){
    this.OnClickedUserDetails.emit(user);
  }
}   