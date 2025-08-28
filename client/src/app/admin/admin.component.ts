import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
})
export class AdminComponent  {
  constructor(private userService:UserService){}
  name:string='';
  gender:string='';
  status:string='';
  subType:string='';
  show(){
    this.userService.createuser(this.name,this.gender,this.status,this.subType)
    console.log(this.userService.getallusers())
  }
}

