import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { Customer } from '../../services/customer';

@Component({
  imports: [FormField, JsonPipe],
  selector: 'app-signal-forom-basic',
  styleUrl: './signal-forom-basic.css',
  templateUrl: './signal-forom-basic.html',
})
export class SignalForomBasic implements OnInit {
  
  customerObj = signal<CustomerModel>({
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  });

  customerList  = signal<any[]>([]);
  CustSr  = inject(Customer)

  customerForm = form(this.customerObj,(schema)=>{
    required(schema.customerName,{message:'Name is Required'}),
    required(schema.customerCity,{message:'City Is Required'}),
    minLength(schema.customerName,3,{message:'Min 3 Char Needed'})
  })

  constructor() { 
  }

  ngOnInit(): void {
    this.getCustomers()
  }
  
  getCustomers() {
    debugger;
    this.CustSr.getCustomerList().subscribe({
      next: (res: any) => {
        debugger;
        this.customerList.set(res.data);
      },
    });
  }

  onEdit(data:any) {
    this.customerObj.set(data);
  }
  onSaveCustomer() {
    if(this.customerForm().invalid()){

    }
    const formValue = this.customerForm().value();
    debugger;
  }
}

class CustomerModel {
  customerId: number;
  customerName: string;
  customerCity: string;
  mobileNo: string;
  email: string;

  constructor() {
    this.customerId = 0;
    this.customerName = '';
    this.customerCity = '';
    this.mobileNo = '';
    this.email ='';
  }
}
