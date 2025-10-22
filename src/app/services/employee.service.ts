import { Injectable } from '@angular/core';
import { Employee, loginData } from '../models/employee.models';
import { Observable,BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
//employee data created using BehaviorSubject
data:Employee[]=[];
store:BehaviorSubject<Employee[]>=new BehaviorSubject<Employee[]>([]);
store$=this.store.asObservable()  //make observable
//set data
addEmployee(emp:Employee){
  this.data.push(emp);
  this.store.next(this.data)
}
//get data
getEmployees(){
  return this.store.getValue();
}


}
