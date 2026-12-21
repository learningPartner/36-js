import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';

@Service()
//@Injectable() //2 -21
export class Customer {
    
  courseName: string = 'Angular';

  http = inject(HttpClient);

  //   constructor(private http: HttpClient) {

  //   }

  getSquare(num: number) {
    debugger;
    const reuslt = num * num;
    return reuslt;
  }

  getCustomerList() {
    debugger;
    return this.http.get("https://freeapi.gerasim.in/api/CarRentalApp/GetCustomers");
  }

  saveCustomer(data:any) {
        debugger;
    return this.http.post("https://freeapi.gerasim.in/api/CarRentalApp/CreateNewCustomer",data)
  }
}
