import { DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Data } from '@angular/router';

@Component({
  imports: [UpperCasePipe,LowerCasePipe,TitleCasePipe, 
    SlicePipe, DecimalPipe, JsonPipe,DatePipe],
  selector: 'app-pipes',
  styleUrl: './pipes.css',
  templateUrl: './pipes.html',
})
export class Pipes {


  firstName: string = 'chetan';

  course = "Angular";

  fullName = "chetan prakash Jogi";

  productPrice: number =  1200.3456;

  cityList: string[]= ['Pune','Nagpur','Thane','Solapur','Mumbai']

  student : any = {
    name:'Chetan',
    city: 'Pune',
    email: 'chetan@gmail.com'
  }

  currentDate: Date = new Date();

  constructor() {
    const newArr = this.cityList.slice(0,2);
    console.log(newArr)

    const newNum  = this.productPrice.toFixed(3);
    console.log(newNum)
  }
  
}
