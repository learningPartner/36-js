import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-basic',
  styleUrl: './reactive-basic.css',
  templateUrl: './reactive-basic.html',
})
export class ReactiveBasic {

  // customerForm: FormGroup = new FormGroup({
  //   customerId: new FormControl(0),
  //   customerName: new FormControl(''),
  //   customerCity: new FormControl(''),
  //   mobileNo: new FormControl(''),
  //   email: new FormControl('')
  // });

  customerForm!: FormGroup;

  customerList = signal<any[]>([]);

  http = inject(HttpClient);
  formBuilder = inject(FormBuilder);

  constructor() {
    this.getCustomers();
    
    this.customerForm = this.formBuilder.group({
      customerId:[0],
      customerName: [''],
      customerCity: [''],
      mobileNo: [''],
      email:['']
    })
  }

  getCustomers() {
    this.http.get('https://freeapi.gerasim.in/api/CarRentalApp/GetCustomers').subscribe({
      next: (res: any) => {
        this.customerList.set(res.data);
      },
    });
  }
  onSaveCustomer() {
    const formValue = this.customerForm.value;
    debugger;
    this.http
      .post('https://freeapi.gerasim.in/api/CarRentalApp/CreateNewCustomer', formValue)
      .subscribe({
        next: (res: any) => {
          if (res.result) {
            alert('Customer Created');
          } else {
            alert(res.message);
          }
        },
      });
  }

  onEdit(customeerData: any) {

    // this.customerForm = new FormGroup({
    //   customerId: new FormControl(customeerData.customerId),
    //   customerName: new FormControl(customeerData.customerName),
    //   customerCity: new FormControl(customeerData.customerCity),
    //   mobileNo: new FormControl(customeerData.mobileNo),
    //   email: new FormControl(customeerData.email),
    // });

    this.customerForm.setValue(customeerData)

  }
}
