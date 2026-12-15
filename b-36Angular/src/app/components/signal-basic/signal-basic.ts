import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-signal-basic',
  styleUrl: './signal-basic.css',
  templateUrl: './signal-basic.html',
})
export class SignalBasic {

  courseName: string = "Angular";

  studentName = signal("Sachin");

  productName = signal<string>("Mobile");



  constructor() {
    console.log(this.productName());
    // setTimeout(() => {
    //   debugger;
    //   this.courseName = "Dot Net"
    // }, 3000);
    setTimeout(() => {
      this.studentName.set("Pranav")
    }, 4000);
    
  }

  changeCourse(name: string) {
    this.courseName =  name;
  }

  changeStudentName(name: string) {
    this.studentName.set(name);
  }

}
