import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'  //this is means we want to provide this service from app module. so we don't need to provide it there in provider array
})
export class AdminService {
  private apiurl="http://localhost:3000"

  constructor(private http:HttpClient) { }
  getAllNotifications():Observable<any>{
    return this.http.get(`${this.apiurl}/api/notifications/`)
  }

  postNotifications(notificationData:any):Observable<any>{
    return this.http.post(`${this.apiurl}/api/notifications/`,notificationData)
  }
}