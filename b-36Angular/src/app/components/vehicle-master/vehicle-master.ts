import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-vehicle-master',
  styleUrl: './vehicle-master.css',
  templateUrl: './vehicle-master.html',
})
export class VehicleMaster {
  newCarObj: any = {
    carId: 0,
    brand: '',
    model: '',
    year: 0,
    color: '',
    dailyRate: 0,
    carImage: '',
    regNo: '',
  };
  vehcileList = signal<any[]>([]);

  constructor(private http: HttpClient) {
    this.loadVehciles()
  }

  loadVehciles() {
    this.http.get("https://api.freeprojectapi.com/api/CarRentalApp/GetCars").subscribe({
      next:(result:any)=>{
        this.vehcileList.set(result.data)
      }
    })
  }
  onSaveCar() {
    this.http.post("https://api.freeprojectapi.com/api/CarRentalApp/CreateNewCar",this.newCarObj).subscribe({
      next:(res:any)=>{
        if(res.result) {
          alert("Vehicle Added Success")
          this.loadVehciles()
        } else {
          alert(res.message)
        }
      },
      error:(err:HttpErrorResponse)=>{

      }
    })
  }
}
