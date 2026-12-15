import { NgFor, NgIf, NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [NgFor, NgIf, NgClass],
  selector: 'app-ng-for-ex',
  styleUrl: './ng-for-ex.css',
  templateUrl: './ng-for-ex.html',
})
export class NgForEx {
  cityList: string[] = ['Pune', 'Mumbai', 'Nagpur', 'Thane', 'Panji', 'Solapur'];

  productList: string[] = ['Mobile', 'Laptop', 'Headphopne', 'Mouse', 'TShirts'];

  tabList: string []= ['Basic Info','Salary Details','Skills','Project', 'Experience']

  inputList: string[] = [
    'checkbox',
    'input',
    'checkbox',
    'button',
    'radio',
    'textarea',
    'text',
    'radio',
  ];

  studentList: any[] = [
    { studName: 'Sachin', city: 'Mumbai', mobile: '1122334455',isActive:true , subjectList: ["Phy","Che","Math"] },
    { studName: 'Rohit', city: 'Noida', mobile: '4455667788',isActive:true , subjectList: ["Phy","Che"]},
    { studName: 'Rahul', city: 'Nagpur', mobile: '4455332211' ,isActive:true, subjectList: ["Phy","Che","Math"]},
    { studName: 'Saurabh', city: 'Jaipur', mobile: '88776655',isActive:false , subjectList: ["Che","Math"]},
    { studName: 'Virat', city: 'Pune', mobile: '9988998800' ,isActive:true, subjectList: ["Phy","Math"]},
    { studName: 'Aniket', city: 'Pune', mobile: '88776655' ,isActive:false, subjectList: ["Phy","Che"]},
    { studName: 'Raja', city: 'Mumbai', mobile: '9988998800',isActive:true , subjectList: ["Che","Bio"]},
  ];

  selectTabName: string = ''

  onSelectTab(tabName: string) {
    this.selectTabName =  tabName;
  }
}
``