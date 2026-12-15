import { Component } from '@angular/core';
import { UserPage } from '../user-page/user-page';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-admin-page',
  styleUrl: './admin-page.css',
  templateUrl: './admin-page.html',
})

export class AdminPage {

  studentName: string = "Manav";


  courseName = "Angular 22";

  printtName() {
    console.log("Hi From Console")
  }

  addTwoNum(num1: number, num2: number) {
    this.studentName = "Punam";
    const result = num1 + num2;
    console.log(result)
  }


}
