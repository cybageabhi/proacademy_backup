import { Component } from '@angular/core';
import { AdminService } from '../services/admin.service';
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {

  constructor(private adminService:AdminService){

  }
  ngOnInit(){
    this.refreshnotification();
  }
  notifications:any;
  sendNotification(){
    const notificationData = {
      message: "Your order has been shipped!",
      userId: "62647b0ee26b7e1a10e89bf1"
    };
    this.adminService.postNotifications(notificationData).subscribe({
      next:(response)=>console.log("notificaiton sent",response),
      error:(error)=> console.log("error sending notification",error)
    });
  }
    refreshnotification(){
      this.adminService.getAllNotifications().subscribe({
        next:(data)=>{
          console.log('notification fetched succesfully',data);
          this.notifications = data;
        },
      error:(error)=>console.log("error fetching notifications",error)
      });
    }
 
}

