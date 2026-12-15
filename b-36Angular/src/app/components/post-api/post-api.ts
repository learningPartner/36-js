import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {  FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-post-api',
  styleUrl: './post-api.css',
  templateUrl: './post-api.html',
})
export class PostAPI {

  newCustomerObj: any = {
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  };
  customerList = signal<any[]>([]);

  http = inject(HttpClient)

  // constructor(private http: HttpClient) {

  // }
  constructor() {
    this.getCustomer();
  }

  getCustomer() {
    this.http.get("https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers").subscribe({
      next:(res:any)=>{
        this.customerList.set(res.data);
      }
    })
  }

  onSaveCustomer() {
    debugger;
    this.http.post("https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer", this.newCustomerObj).subscribe({
      next:(response:any) =>{
        debugger;
        if(response.result) {
          alert("Customer Created Success")
          this.getCustomer();
        } else {
          alert(response.message)
        }
      },
      error:(err:HttpErrorResponse)=>{
         debugger;
      }
    })
  }

}
