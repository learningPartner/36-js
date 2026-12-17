import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-signal-forom-basic',
  styleUrl: './signal-forom-basic.css',
  templateUrl: './signal-forom-basic.html',
})
export class SignalForomBasic {
  
  customerObj = signal<CustomerModel>({
    customerId: 0,
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
  });

  customerForm = form(this.customerObj);

  onSaveCustomer() {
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
