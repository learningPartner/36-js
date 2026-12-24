import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { UserPage } from '../user-page/user-page';

@Component({
  imports: [UserPage],
  selector: 'app-view-child-ex',
  styleUrl: './view-child-ex.css',
  templateUrl: './view-child-ex.html',
})
export class ViewChildEx {

  @ViewChild("txtName") textElement!: ElementRef;
  @ViewChild("txtFullName") txtFullNameElement!: ElementRef;

  @ViewChild(UserPage) userComponent!: UserPage;

  // readText() {
  //   const textElement =  document.getElementById("txtName") as any;
  //   debugger;;
  //   if(textElement != null) {
  //     const value  = textElement['value'];
  //     alert(value)
  //   }
  // }
  
  //document.getElementById("txtName")
  //this.textElement.nativeElement

  readChildCompoennt() {
    if(this.userComponent) {
        const data =  this.userComponent.isSidePanelVisiable;
    }
  
    debugger;
  }

  readTextValue() {
    if(this.textElement) {
      const value =  this.textElement.nativeElement.value;
      alert(value)
    }
  }

  copyPaste() {
    if(this.textElement) {
      const name =  this.textElement.nativeElement.value;
      this.txtFullNameElement.nativeElement.value =  name;
    }
  }
}
