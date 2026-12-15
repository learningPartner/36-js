import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-bindings',
  styleUrl: './data-bindings.css',
  templateUrl: './data-bindings.html',
})
export class DataBindings {

  courseName: string = "Angular 22";
  hint: string = "Enter Course Name";
  circleClassName: string = "circle";
  studentName: string = "Chetan";
  selectCity: string = "mum";
  backClassName: string = "darkBack"
  numOfRows: number = 4;
  myInputType: string = "text"
  isActive: boolean = false;

  employeeObj: any = {
    empName: '',
    empCity:'',
    empState: ''
  }

  showAlert() {
    alert("Welcome B-36");
  }

  onCityChanged() {
    console.log("City Got Chnaged")
  }

  onMumbaiClick() {
    console.log("Mumbai clicked")
  }

  onTextChange() {
    console.log("text box value chnages")
  }

  onMouseENterDiv(){
    console.log("Mouse Enter Div")
  }

  onMouseLfetDiv() {
    console.log("Mouse Left Div");
  }

  showLanguageName(name:string) {
    debugger;
    this.courseName =  name;
    alert(name)
  }

  getPieValue() { 
    return 3.14;
  }

  getAddtion(num1: number, num2: number) {
    return num1 + num2;
  }



}
