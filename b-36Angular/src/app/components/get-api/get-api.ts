import { NgFor } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  imports: [NgFor],
  selector: 'app-get-api',
  styleUrl: './get-api.css',
  templateUrl: './get-api.html',
})
export class GetApi {


  // http: HttpClient = new HttpClient();

  userList: any [] = [];

  usersData = signal<any[]>([]);

  photosList = signal<any[]>([]);

  cityList = signal<any[]>([]);

  httpClient = inject(HttpClient); //v16

  constructor(private http:HttpClient) {

  }


  getAllUsers() {
    debugger;
    this.http.get("https://jsonplaceholder.typicode.com/users").subscribe({
      next:(result: any) =>  {
        debugger;
        this.usersData.set(result)
      },
      error:(error:HttpErrorResponse)=>{
        debugger;
      }
    })
  }

  getPhotos() {
    this.http.get("https://jsonplaceholder.typicode.com/photos").subscribe({
      next:(response:any) =>{
        this.photosList.set(response)
      },
      error:(err:HttpErrorResponse) =>{

      }
    })
  }

  getAllCity() {
    this.http.get("https://freeapi.gerasim.in/api/FlightBooking/GetAllCity").subscribe({
      next:(res:any)=>{
        this.cityList.set(res.data);
      },
      error:(err:HttpErrorResponse)=>{

      }
    })
  }


}
