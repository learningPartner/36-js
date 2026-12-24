import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

 

@Service()
export class CarService {

    http = inject(HttpClient);

    getAllCars() {
        return this.http.get("https://testprojectapi.gerasim.in/api/CarRentalApp/GetCars");
    }

    getAllBookings() {
        return this.http.get("https://testprojectapi.gerasim.in/api/CarRentalApp/geAllBookings");
    }

}
