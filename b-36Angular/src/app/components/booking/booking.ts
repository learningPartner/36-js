import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarService } from '../../services/car-service';
 

@Component({
  imports: [FormsModule],
  selector: 'app-booking',
  styleUrl: './booking.css',
  templateUrl: './booking.html',
})
export class Booking implements OnInit {

  newBookingObj: any = {
    customerName: '',
    customerCity: '',
    mobileNo: '',
    email: '',
    bookingId: 0,
    carId: 0,
    bookingDate: '',
    discount: 0,
    totalBillAmount: 0
  };

  carList = signal<any[]>([]);
  bookingList = signal<any[]>([]);
  isLoadingBookings = signal(false);
  bookingError = signal('');

  carSer =  inject(CarService);

  ngOnInit(): void {
    this.getCars();
    this.getBookings();
  }

  getCars(){
    this.carSer.getAllCars().subscribe({
      next:(res:any)=>{
        this.carList.set(res.data);
      }
    })
  }

  getBookings() {
    this.isLoadingBookings.set(true);
    this.bookingError.set('');
    this.carSer.getAllBookings().subscribe({
      next: (res) => {
        this.isLoadingBookings.set(false);
        if (!res.result) {
          this.bookingError.set(res.message || 'Unable to load bookings.');
          return;
        }
        this.bookingList.set(res.data);
      },
      error: () => {
        this.isLoadingBookings.set(false);
        this.bookingError.set('Unable to load bookings. Please try again.');
      }
    });
  }

  onSaveBooking() {
    const fromData=  this.newBookingObj;
    debugger;
  }


}
