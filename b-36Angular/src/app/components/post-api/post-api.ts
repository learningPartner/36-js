import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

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
  isUpdateMode: boolean = false;

  http = inject(HttpClient);

  // constructor(private http: HttpClient) {

  // }
  constructor() {
    this.getCustomer();
  }

  getCustomer() {
    this.http.get('https://api.freeprojectapi.com/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        this.customerList.set(res.data);
      },
    });
  }

  onSaveCustomer() {
    debugger;
    this.http
      .post(
        'https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCustomer',
        this.newCustomerObj,
      )
      .subscribe({
        next: (response: any) => {
          debugger;
          if (response.result) {
            alert('Customer Created Success');
            this.getCustomer();
          } else {
            alert(response.message);
          }
        },
        error: (err: HttpErrorResponse) => {
          debugger;
        },
      });
  }

  onUpdateCustomer() {
    this.http
      .put('https://api.freeprojectapi.com/api/CarRentalApp/UpdateCustomer', this.newCustomerObj)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            alert('Customer Updated Success');
            this.getCustomer();
          } else {
            alert(res.message);
          }
        },
      });
  }

  onDelete(id: number) {
    debugger;
    const isDelete = confirm("Are you Sure Want to Delete");
    if(isDelete == true) {
      this.http.delete("https://api.freeprojectapi.com/api/CarRentalApp/DeletCustomerById?id=" +id).subscribe({
      next:(res:any)=>{
        if (res.result) {
            alert('Customer Deleted Success');
            this.getCustomer();
          } else {
            alert(res.message);
          }
      }
    })
    }
    
  }

  onEdit(data: any) {
    debugger;
    this.newCustomerObj = data;
    this.isUpdateMode = true;
  }

  reset() {
    this.newCustomerObj = {
      customerId: 0,
      customerName: '',
      customerCity: '',
      mobileNo: '',
      email: '',
    };
  }
}
