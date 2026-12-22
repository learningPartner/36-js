import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-life-cycle-ex',
  styleUrl: './life-cycle-ex.css',
  templateUrl: './life-cycle-ex.html',
})
export class LifeCycleEx implements OnChanges, OnInit, AfterViewInit, AfterViewChecked,DoCheck, AfterContentInit, AfterContentChecked,OnDestroy {

  constructor() {
     console.log("constructor")
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("ngOnChanges") 
    //resuable component 
  }

  ngOnInit(): void {
     console.log("ngOnInit")
     // component got initialized 
     // API Call Func Invoke
     // Subscription 
  }
   
  ngDoCheck(): void {
     console.log("ngDoCheck")

     //chnage detection 
  }

  ngAfterContentInit(): void {
     console.log("ngAfterContentInit") // any Extranl UI Intialization started 
  }

  ngAfterContentChecked(): void {
     console.log("ngOnngAfterContentChecked") //extranl UI got Initialized
  }
 

  ngAfterViewInit(): void {
     console.log("ngAfterViewInit") // component own UI rendering starts
  }

  ngAfterViewChecked(): void {
     console.log("ngAfterViewChecked") //component renmdering has been done 
  }

  ngOnDestroy(): void {
     console.log("ngOnDestroy") //when compouent desroty 
  }



}
