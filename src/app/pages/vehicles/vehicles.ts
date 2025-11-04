import { Component, OnInit, inject } from '@angular/core';
import { APIResponse, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  newCarObj: CarModel;
  http = inject(HttpClient);
  carList: CarModel[] = [];

  constructor() {
    this.newCarObj = new CarModel();
  }

  ngOnInit(): void {
    this.getAllCars();
  }

  getAllCars() {
    this.http.get<CarModel[]>('http://127.0.0.1:8000/cars/')
      .subscribe((res) => {
        this.carList = res;
        console.log('Cars Loaded:', this.carList);
      });
  }
  onSaveCar() {
    debugger;
    this.http
      .post<APIResponse>('http://127.0.0.1:8000/cars/', this.newCarObj)
      .subscribe((res: APIResponse) => {
        debugger;
        if (res.result) {
          console.log(res.result);
          alert('Vehicle Created Successfully'); 
        } else {
          alert(res.message);
        }
      });
  }
}
