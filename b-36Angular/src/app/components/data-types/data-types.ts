import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-data-types',
  styleUrl: './data-types.css',
  templateUrl: './data-types.html',
})
export class DataTypes {

  //string , number, boolean , date , undefined, null, nan, symbol, array, object , fucntion

  //declartion  + initialization
  courseName: string = "Angular 22";
  rollNo: number = 121;
  productPrice: number = 500.45;
  isActive : boolean = true;
  currentDate: Date =  new Date()

  //declaration
  studentName: string;
  studentCity?: string;
  
  //initialization
  cityName = "Pune";

  //double dataType || union
  employeeId: string | number | boolean;

  //never use any
  product: any;


  constructor(){
    debugger;
    this.product = "Mobile";
    this.product = {name:'sdsd'}
    this.product = true;

    this.studentName = "Hemant";
    this.rollNo =  343;

    this.employeeId = 123;
    this.employeeId = "QWQW21323##";

    this.employeeId = true;
    console.log(this.studentName)


  }

 




}
