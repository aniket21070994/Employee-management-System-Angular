import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import { Observable } from 'rxjs';
import { Employee } from '../../models/employee.models';
import { EmployeeService } from '../../services/employee.service';
@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule,CommonModule,MatSelectModule,MatFormFieldModule,MatIconModule,MatInputModule,MatButtonModule],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent {
  employee:FormGroup;
  observableEmp:Observable<Employee[]>
 
constructor(private fb:FormBuilder,private empService:EmployeeService){
  this.employee=this.fb.group({
    name:['',[Validators.required,Validators.minLength(3)]],
    email:['',[Validators.required,Validators.email]],
    age:['',[Validators.required,Validators.min(18)]],
    department:['',[Validators.required]],
    skills:fb.array([])
  })
 this.observableEmp=this.empService.store$
 
}
get skills():FormArray{
  return this.employee.get('skills') as FormArray
}
addSkill(){
let temp=this.fb.group({
  skillName:['',Validators.required]
})
 this.skills.push(temp);
}
removeSkill(index:number){
  this.skills.removeAt(index)
}
save(){
  console.log(this.employee.value)
  console.log("all employees",this.empService.getEmployees());
  this.empService.addEmployee(this.employee.value)
  
}
  
}
