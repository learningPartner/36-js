import { NgIf, NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [NgIf, FormsModule],
  selector: 'app-structural-dir',
  styleUrl: './structural-dir.css',
  templateUrl: './structural-dir.html',
})
export class StructuralDir {

  isDiv1Visiable: boolean = true;
  div2VisiableState: string = "visiable";

  num1: number = 0;
  num2: number = 0;

  selectedCast: string = '';

  isOfferAvailabel : boolean =  false;
  offerCode: string = '';

  userInput: number = 0;


  onShowDiv1() {
    this.isDiv1Visiable = true;
  }

  onHideDiv1(){
    this.isDiv1Visiable = false;
  }

  toggleDiv2() {
    // if(this.div2VisiableState == "visiable") {
    //   this.div2VisiableState = "Hidden";
    // } else {
    //   this.div2VisiableState = "visiable";
    // }
    this.div2VisiableState = this.div2VisiableState == "visiable" ? 'Hidden' : 'visiable'
  }
}
