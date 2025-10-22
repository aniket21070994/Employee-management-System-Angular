import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../../models/employee.models';
import { EmployeeService } from '../../services/employee.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import{MatCardModule} from '@angular/material/card'
import { CommonModule } from '@angular/common';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-employee-detail',
  imports: [MatCardModule,RouterLink,CommonModule,MatFormFieldModule,MatInputModule,MatIconModule,MatButtonModule
  ],
  templateUrl: './employee-detail.component.html',
  styleUrl: './employee-detail.component.css'
})
export class EmployeeDetailComponent {

  connection$:Observable<Employee[]>;
  data?:Employee;
  index?:number;
  isdata:boolean=false
  constructor(private empservice:EmployeeService,private router:ActivatedRoute){
    this.connection$=this.empservice.store$;
    this.router.paramMap.subscribe((params)=>{
     this.index=Number(params.get('id'))
     let employeeList=this.empservice.getEmployees()
     if(employeeList.length>0) { this.isdata=true}
     this.data=employeeList[this.index]
     console.log("employee detail component",this.data.skills);
    })
   
   
    // console.log("employee detail component",this.data);
    
  }
}
