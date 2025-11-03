import { Component, inject } from '@angular/core';
import { APIResponse, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles {
  newCarObj: CarModel;

  http = inject(HttpClient);

  constructor() {
    this.newCarObj = new CarModel();
  }

  onSaveCar() {
    debugger
    this.http.post<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar" ,this.newCarObj).subscribe((res:APIResponse)=>{
        debugger
        if(res.result){
          console.log(res.result);
          alert("Vehicle Created Successfully");
        }else{
          alert(res.message);
        }
    })
  }
}
