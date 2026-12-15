import { NgClass, NgFor, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgClass,NgStyle, FormsModule, NgFor],
  selector: 'app-attr-dir',
  styleUrl: './attr-dir.css',
  templateUrl: './attr-dir.html',
})
export class AttrDir {

  div1ClassName: string = "bg-danger";
  isStudentActive: boolean = false;
  selectClassName: string = '';

  divBgColor: string = '';

  input1: string ='';
   input2: string ='';

  userStyle = {
    color:'grey',
    'font-size':'25px',
    'font-weight':'700'
  }

    studentList: any[] = [
    {statusColor:'red', studName: 'Sachin', city: 'Mumbai', mobile: '1122334455',isActive:true , subjectList: ["Phy","Che","Math"] },
    {statusColor:'orange', studName: 'Rohit', city: 'Noida', mobile: '4455667788',isActive:true , subjectList: ["Phy","Che"]},
    {statusColor:'blue', studName: 'Rahul', city: 'Nagpur', mobile: '4455332211' ,isActive:true, subjectList: ["Phy","Che","Math"]},
    {statusColor:'red', studName: 'Saurabh', city: 'Jaipur', mobile: '88776655',isActive:false , subjectList: ["Che","Math"]},
    {statusColor:'green', studName: 'Virat', city: 'Pune', mobile: '9988998800' ,isActive:true, subjectList: ["Phy","Math"]},
    {statusColor:'yello', studName: 'Aniket', city: 'Pune', mobile: '88776655' ,isActive:false, subjectList: ["Phy","Che"]},
    {statusColor:'teal', studName: 'Raja', city: 'Mumbai', mobile: '9988998800',isActive:true , subjectList: ["Che","Bio"]},
  ];

  addDiv1Class(className: string) {
    this.div1ClassName =  className;
  }


}
