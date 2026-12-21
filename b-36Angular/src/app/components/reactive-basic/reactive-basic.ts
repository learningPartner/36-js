import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Customer } from '../../services/customer';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-reactive-basic',
  styleUrl: './reactive-basic.css',
  templateUrl: './reactive-basic.html',
  providers: [Customer]
})
export class ReactiveBasic {
  customerForm: FormGroup = new FormGroup({
    customerId: new FormControl(0),
    customerName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    customerCity: new FormControl('', Validators.required),
    mobileNo: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.pattern('[0-9]+'),
    ]),
    email: new FormControl(''),
  });

  //customerForm!: FormGroup;

  customerList = signal<any[]>([]);

  http = inject(HttpClient);
  formBuilder = inject(FormBuilder);
  custSrv = inject(Customer);

  constructor() {
    this.getCustomers();

    // this.customerForm = this.formBuilder.group({
    //   customerId:[0],
    //   customerName: ['',[Validators.required]],
    //   customerCity: [''],
    //   mobileNo: [''],
    //   email:['']
    // })
    this.custSrv.courseName = "Java"

    const sq1 = this.custSrv.getSquare(4);
    debugger;
  }

  // getSquare(num: number) {
  //   const reuslt= num * num;
  //   return reuslt;
  // }

  // getCustomers() {
  //   this.http.get('https://freeapi.gerasim.in/api/CarRentalApp/GetCustomers').subscribe({
  //     next: (res: any) => {
  //       this.customerList.set(res.data);
  //     },
  //   });
  // }

  getCustomers() {
    debugger;
    this.custSrv.getCustomerList().subscribe({
      next: (res: any) => {
        debugger;
        this.customerList.set(res.data);
      },
    });
  }
  // onSaveCustomer() {
  //   const formValue = this.customerForm.value;
  //   debugger;
  //   this.customerForm.markAllAsTouched();
  //   if (!this.customerForm.invalid) {
  //     this.http
  //       .post('https://freeapi.gerasim.in/api/CarRentalApp/CreateNewCustomer', formValue)
  //       .subscribe({
  //         next: (res: any) => {
  //           if (res.result) {
  //             alert('Customer Created');
  //           } else {
  //             alert(res.message);
  //           }
  //         },
  //       });
  //   }
  // }

  onSaveCustomer() {
    const formValue = this.customerForm.value;
    debugger;
    this.customerForm.markAllAsTouched();
    if (!this.customerForm.invalid) {
      this.custSrv.saveCustomer(formValue).subscribe({
        next: (res: any) => {
          debugger;
          if (res.result) {
            alert('Customer Created');
          } else {
            alert(res.message);
          }
        },
      });
    }
  }

  onEdit(customeerData: any) {
    // this.customerForm = new FormGroup({
    //   customerId: new FormControl(customeerData.customerId),
    //   customerName: new FormControl(customeerData.customerName),
    //   customerCity: new FormControl(customeerData.customerCity),
    //   mobileNo: new FormControl(customeerData.mobileNo),
    //   email: new FormControl(customeerData.email),
    // });

    this.customerForm.setValue(customeerData);
  }
}
